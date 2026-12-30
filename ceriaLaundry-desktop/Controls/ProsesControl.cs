using System.Net.Http.Json;
using System.Text.Json;
using CeriaLaundry.Desktop.Models;

namespace CeriaLaundry.Desktop.Controls;

public partial class ProsesControl : UserControl
{
    private HttpClient? _httpClient;
    private JsonSerializerOptions? _jsonOptions;
    private bool _isLoggedIn;
    private bool _isLoading;
    private bool _isUpdatingStatus;
    private string? _lastOrdersJson;
    private List<Pesanan> _orders = new();

    // Event agar MainForm memperbarui indikator status API di header
    public event Action<bool>? ApiConnectionChanged;

    public ProsesControl()
    {
        InitializeComponent();
        ClearData();
    }

    // Menerima HttpClient & JsonSerializerOptions yang sama dari MainForm
    public void ConfigureApi(HttpClient httpClient, JsonSerializerOptions jsonOptions)
    {
        _httpClient = httpClient;
        _jsonOptions = jsonOptions;
    }

    public void SetLoginState(bool isLoggedIn)
    {
        _isLoggedIn = isLoggedIn;
        if (!isLoggedIn)
        {
            lblStatusInfo.Text = "Silakan login dulu di panel kiri bawah untuk mengelola proses laundry.";
        }
    }

    public void ClearData()
    {
        _orders.Clear();
        _lastOrdersJson = null;
        RenderBoard();
        if (!_isLoggedIn)
        {
            lblStatusInfo.Text = "Silakan login dulu di panel kiri bawah untuk mengelola proses laundry.";
        }
    }

    // Mengambil daftar pesanan dari GET /api/pesanan (sama seperti ProsesPage.tsx & StafPesananScreen.tsx)
    public async Task LoadDataAsync(bool isAutoRefresh = false)
    {
        if (_httpClient == null || _jsonOptions == null || _isLoading) return;
        if (isAutoRefresh && (_isUpdatingStatus || IsAnyStatusDropdownOpen())) return;

        if (!_isLoggedIn)
        {
            if (!isAutoRefresh) ClearData();
            return;
        }

        _isLoading = true;
        try
        {
            if (!isAutoRefresh)
            {
                btnRefresh.Enabled = false;
                btnRefresh.Text = "Memuat...";
            }

            var response = await _httpClient.GetAsync("pesanan");
            if (!response.IsSuccessStatusCode)
            {
                if (isAutoRefresh)
                {
                    if ((int)response.StatusCode >= 500)
                        ApiConnectionChanged?.Invoke(false);
                    return;
                }

                var errMsg = await ReadErrorMessageAsync(response);
                MessageBox.Show(
                    errMsg,
                    $"Gagal Memuat Proses ({(int)response.StatusCode})",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Warning
                );
                return;
            }

            var result = await response.Content
                .ReadFromJsonAsync<ApiResponse<List<Pesanan>>>(_jsonOptions);
            var nextOrders = result?.Data ?? new List<Pesanan>();
            var nextJson = JsonSerializer.Serialize(nextOrders, _jsonOptions);

            if (!isAutoRefresh || nextJson != _lastOrdersJson)
            {
                _orders = nextOrders;
                _lastOrdersJson = nextJson;
                RenderBoard();
                UpdateSummaryText();
            }

            ApiConnectionChanged?.Invoke(true);
        }
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException)
        {
            ApiConnectionChanged?.Invoke(false);
            if (!isAutoRefresh)
            {
                MessageBox.Show(
                    $"Gagal terhubung ke server REST API.\nPastikan base_server sudah dijalankan.\n\nDetail: {ex.Message}",
                    "Koneksi Gagal",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
            }
        }
        finally
        {
            _isLoading = false;
            if (!isAutoRefresh)
            {
                btnRefresh.Enabled = true;
                btnRefresh.Text = "Refresh Data";
            }
        }
    }

    private bool IsAnyStatusDropdownOpen()
    {
        return HasOpenComboBox(listDiterima) ||
               HasOpenComboBox(listDicuci) ||
               HasOpenComboBox(listDisetrika) ||
               HasOpenComboBox(listSiapDiambil);
    }

    private static bool HasOpenComboBox(Control parent)
    {
        foreach (Control c in parent.Controls)
        {
            if (c is ComboBox cmb && (cmb.DroppedDown || cmb.Focused))
                return true;
            if (c.HasChildren && HasOpenComboBox(c))
                return true;
        }
        return false;
    }

    private void UpdateSummaryText(string? prefix = null)
    {
        int aktif = _orders.Count(o => o.StatusCucian != "selesai");
        int selesai = _orders.Count(o => o.StatusCucian == "selesai");
        string ringkasan = $"{aktif} pesanan aktif dalam proses · {selesai} selesai";
        lblStatusInfo.Text = string.IsNullOrWhiteSpace(prefix)
            ? ringkasan
            : $"{prefix} ({ringkasan})";
    }

    // Merender 4 kolom tahap progres (diterima, dicuci, disetrika, siap_diambil) seperti ProsesPage.tsx
    private void RenderBoard()
    {
        RenderColumn(listDiterima, lblCountDiterima, "diterima");
        RenderColumn(listDicuci, lblCountDicuci, "dicuci");
        RenderColumn(listDisetrika, lblCountDisetrika, "disetrika");
        RenderColumn(listSiapDiambil, lblCountSiapDiambil, "siap_diambil");
    }

    private void RenderColumn(Panel listPanel, Label lblCount, string stageValue)
    {
        var items = _orders.Where(o => o.StatusCucian == stageValue).ToList();
        lblCount.Text = items.Count.ToString();

        var scrollPos = new Point(
            Math.Abs(listPanel.AutoScrollPosition.X),
            Math.Abs(listPanel.AutoScrollPosition.Y)
        );

        listPanel.SuspendLayout();
        listPanel.Controls.Clear();

        if (items.Count == 0)
        {
            listPanel.Controls.Add(new Label
            {
                Dock = DockStyle.Top,
                Font = new Font("Segoe UI", 8F, FontStyle.Italic),
                ForeColor = Color.FromArgb(140, 153, 145),
                Height = 52,
                Text = _isLoggedIn ? "Tidak ada pesanan di tahap ini." : "Perlu login.",
                TextAlign = ContentAlignment.MiddleCenter
            });
            listPanel.ResumeLayout();
            return;
        }

        // Urutkan terbalik karena Dock = Top menumpuk kontrol dari bawah ke atas
        for (int i = items.Count - 1; i >= 0; i--)
        {
            var card = CreateOrderCard(items[i]);
            var spacer = new Panel
            {
                BackColor = Color.FromArgb(238, 243, 239),
                Dock = DockStyle.Top,
                Height = 8
            };
            listPanel.Controls.Add(spacer);
            listPanel.Controls.Add(card);
        }

        listPanel.ResumeLayout();
        if (scrollPos.Y > 0)
        {
            listPanel.AutoScrollPosition = scrollPos;
        }
    }

    private Panel CreateOrderCard(Pesanan order)
    {
        var card = new Panel
        {
            BackColor = Color.White,
            BorderStyle = BorderStyle.FixedSingle,
            Dock = DockStyle.Top,
            Height = 112,
            Padding = new Padding(10, 8, 10, 8)
        };

        var lblNota = new Label
        {
            AutoEllipsis = true,
            Dock = DockStyle.Top,
            Font = new Font("Segoe UI", 8.5F, FontStyle.Bold),
            ForeColor = Color.FromArgb(22, 132, 91),
            Height = 18,
            Text = order.Nota,
            UseMnemonic = false
        };

        var lblPelanggan = new Label
        {
            AutoEllipsis = true,
            Dock = DockStyle.Top,
            Font = new Font("Segoe UI", 9.5F, FontStyle.Bold),
            ForeColor = Color.FromArgb(36, 57, 46),
            Height = 20,
            Text = order.PelangganNama,
            UseMnemonic = false
        };

        var lblLayanan = new Label
        {
            AutoEllipsis = true,
            Dock = DockStyle.Top,
            Font = new Font("Segoe UI", 8F),
            ForeColor = Color.FromArgb(101, 116, 107),
            Height = 18,
            Text = $"{order.LayananNama} · {order.JumlahDisplay}",
            UseMnemonic = false
        };

        var pnlFoot = new Panel
        {
            Dock = DockStyle.Bottom,
            Height = 28
        };

        var lblTanggal = new Label
        {
            Anchor = AnchorStyles.Top | AnchorStyles.Left,
            AutoEllipsis = true,
            Font = new Font("Segoe UI", 7.5F),
            ForeColor = Color.FromArgb(148, 163, 155),
            Location = new Point(0, 6),
            Size = new Size(76, 16),
            Text = PesananHelper.FormatTanggal(order.TanggalMasuk),
            UseMnemonic = false
        };

        var cmbStatus = new ComboBox
        {
            Anchor = AnchorStyles.Top | AnchorStyles.Right,
            DropDownStyle = ComboBoxStyle.DropDownList,
            Font = new Font("Segoe UI", 8F),
            Location = new Point(78, 2),
            Size = new Size(104, 22)
        };

        foreach (var opt in PesananHelper.DaftarStatusCucian)
        {
            cmbStatus.Items.Add(opt);
        }

        // Pilih status saat ini sebelum event handler dipasang agar tidak memicu PATCH saat render
        SelectStatus(cmbStatus, order.StatusCucian);

        // Lebar awal disesuaikan saat layout kartu selesai
        pnlFoot.Resize += (_, _) =>
        {
            int comboWidth = Math.Min(116, Math.Max(92, pnlFoot.ClientSize.Width - 78));
            cmbStatus.Width = comboWidth;
            cmbStatus.Left = pnlFoot.ClientSize.Width - comboWidth;
            lblTanggal.Width = Math.Max(40, cmbStatus.Left - 4);
        };

        cmbStatus.SelectedIndexChanged += async (_, _) =>
        {
            if (cmbStatus.SelectedItem is not StatusOption selected) return;
            if (selected.Value == order.StatusCucian) return;

            await UpdateOrderStageAsync(order, selected.Value, cmbStatus);
        };

        pnlFoot.Controls.Add(cmbStatus);
        pnlFoot.Controls.Add(lblTanggal);

        // Urutan Dock = Top / Bottom: tambahkan pnlFoot terakhir agar dihitung dulu
        card.Controls.Add(lblLayanan);
        card.Controls.Add(lblPelanggan);
        card.Controls.Add(lblNota);
        card.Controls.Add(pnlFoot);

        return card;
    }

    private static void SelectStatus(ComboBox cmb, string statusValue)
    {
        for (int i = 0; i < cmb.Items.Count; i++)
        {
            if (cmb.Items[i] is StatusOption opt && opt.Value == statusValue)
            {
                cmb.SelectedIndex = i;
                return;
            }
        }
    }

    // Memperbarui status cucian lewat PATCH /api/pesanan/:id/status
    private async Task UpdateOrderStageAsync(Pesanan order, string nextStatus, ComboBox cmbStatus)
    {
        if (_httpClient == null || _jsonOptions == null) return;

        string prevStatus = order.StatusCucian;
        cmbStatus.Enabled = false;
        _isUpdatingStatus = true;

        try
        {
            var payload = new { statusCucian = nextStatus };
            var response = await _httpClient.PatchAsJsonAsync(
                $"pesanan/{order.Id}/status",
                payload,
                _jsonOptions
            );

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content
                    .ReadFromJsonAsync<ApiResponse<Pesanan>>(_jsonOptions);
                var updated = result?.Data;

                int idx = _orders.FindIndex(o => o.Id == order.Id);
                if (idx >= 0)
                {
                    if (updated != null)
                        _orders[idx] = updated;
                    else
                        _orders[idx].StatusCucian = nextStatus;
                }

                _lastOrdersJson = JsonSerializer.Serialize(_orders, _jsonOptions);
                ApiConnectionChanged?.Invoke(true);
                RenderBoard();
                UpdateSummaryText(
                    $"Status {order.Nota} diperbarui ke {PesananHelper.LabelStatusCucian(nextStatus)}."
                );
            }
            else
            {
                var errMsg = await ReadErrorMessageAsync(response);
                SelectStatus(cmbStatus, prevStatus);
                cmbStatus.Enabled = true;
                MessageBox.Show(
                    errMsg,
                    $"Gagal Memperbarui Status ({(int)response.StatusCode})",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Warning
                );
            }
        }
        catch (HttpRequestException ex)
        {
            ApiConnectionChanged?.Invoke(false);
            SelectStatus(cmbStatus, prevStatus);
            cmbStatus.Enabled = true;
            MessageBox.Show(
                $"Gagal terhubung ke server REST API.\n\nDetail: {ex.Message}",
                "Koneksi Gagal",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
        }
        finally
        {
            _isUpdatingStatus = false;
        }
    }

    private async void btnRefresh_Click(object? sender, EventArgs e)
    {
        if (!_isLoggedIn)
        {
            MessageBox.Show(
                "Silakan login terlebih dahulu sebagai Staf atau Owner di panel kiri bawah (contoh: admin / admin123).",
                "Perlu Login",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            return;
        }

        await LoadDataAsync();
    }

    private async Task<string> ReadErrorMessageAsync(HttpResponseMessage response)
    {
        try
        {
            if (_jsonOptions != null)
            {
                var err = await response.Content.ReadFromJsonAsync<ApiResponse<object>>(_jsonOptions);
                if (!string.IsNullOrWhiteSpace(err?.Message))
                    return err.Message;
            }
        }
        catch
        {
            // Jika respons bukan JSON, fallback ke isi teks mentah
        }

        var raw = await response.Content.ReadAsStringAsync();
        return string.IsNullOrWhiteSpace(raw)
            ? $"Permintaan gagal dengan status {(int)response.StatusCode}."
            : raw;
    }
}
