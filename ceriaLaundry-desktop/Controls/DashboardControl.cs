using System.Net.Http.Json;
using System.Text.Json;
using CeriaLaundry.Desktop.Models;

namespace CeriaLaundry.Desktop.Controls;

public partial class DashboardControl : UserControl
{
    private HttpClient? _httpClient;
    private JsonSerializerOptions? _jsonOptions;
    private bool _isLoggedIn;
    private string? _userName;
    private bool _isLoading;
    private string? _lastSummaryJson;
    private string? _lastServicesJson;

    // Event agar MainForm tetap menjadi satu-satunya jendela yang mengatur navigasi & status API
    public event EventHandler? CreateOrderRequested;
    public event EventHandler? ViewAllOrdersRequested;
    public event Action<bool>? ApiConnectionChanged;

    // Baris ringkas untuk tabel "Ringkasan Layanan"
    private sealed class LayananRingkasRow
    {
        public string Nama { get; set; } = string.Empty;
        public string Estimasi { get; set; } = string.Empty;
        public string Tarif { get; set; } = string.Empty;
    }

    public DashboardControl()
    {
        InitializeComponent();
        ConfigureOrdersGrid();
        ConfigureServicesGrid();
        RenderEmptyActivity("Silakan login di panel kiri bawah untuk melihat aktivitas terbaru.");
    }

    // Menerima HttpClient & JsonSerializerOptions yang sama dari MainForm
    public void ConfigureApi(HttpClient httpClient, JsonSerializerOptions jsonOptions)
    {
        _httpClient = httpClient;
        _jsonOptions = jsonOptions;
    }

    // Memperbarui status login yang ditampilkan di toolbar
    public void SetLoginState(bool isLoggedIn, string? userName = null)
    {
        _isLoggedIn = isLoggedIn;
        _userName = userName;

        if (isLoggedIn)
        {
            lblStatusInfo.Text = string.IsNullOrWhiteSpace(userName)
                ? "Ringkasan operasional Laundry Ceria dari REST API."
                : $"Selamat datang kembali, {userName}! Berikut ringkasan Laundry Ceria.";
        }
        else
        {
            lblStatusInfo.Text = "Silakan login dulu di panel kiri bawah untuk melihat ringkasan dashboard.";
        }
    }

    // Membersihkan data saat user logout
    public void ClearData()
    {
        _lastSummaryJson = null;
        _lastServicesJson = null;

        lblStatPesananValue.Text = "0";
        lblStatPesananFoot.Text = "0 selesai";

        lblStatPelangganValue.Text = "0";
        lblStatPelangganFoot.Text = "0 layanan aktif";

        lblStatPendapatanValue.Text = "Rp 0";
        lblStatPendapatanFoot.Text = "0 transaksi lunas";

        lblStatProsesValue.Text = "0";
        lblStatProsesFoot.Text = "Belum bayar: Rp 0";

        dgvRecentOrders.DataSource = null;
        lblOrdersEmpty.Text = "Perlu login untuk menampilkan pesanan terbaru.";
        lblOrdersEmpty.Visible = true;

        dgvServices.DataSource = null;
        lblServicesCount.Text = "0 layanan";
        lblServicesEmpty.Text = "Perlu login atau klik Refresh Data.";
        lblServicesEmpty.Visible = true;

        RenderEmptyActivity("Silakan login di panel kiri bawah untuk melihat aktivitas terbaru.");
    }

    // Mengambil data dari GET /api/dashboard (butuh JWT) dan GET /api/layanan (publik)
    public async Task LoadDataAsync(bool isAutoRefresh = false)
    {
        if (_httpClient == null || _jsonOptions == null || _isLoading) return;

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

            var dashboardTask = _httpClient.GetAsync("dashboard");
            var layananTask = _httpClient.GetAsync("layanan");

            await Task.WhenAll(dashboardTask, layananTask);

            var dashResponse = dashboardTask.Result;
            var layananResponse = layananTask.Result;

            if (!dashResponse.IsSuccessStatusCode)
            {
                if (isAutoRefresh)
                {
                    if ((int)dashResponse.StatusCode >= 500)
                        ApiConnectionChanged?.Invoke(false);
                    return;
                }

                var errMsg = await ReadErrorMessageAsync(dashResponse);
                MessageBox.Show(
                    errMsg,
                    $"Gagal Memuat Dashboard ({(int)dashResponse.StatusCode})",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Warning
                );
                return;
            }

            var dashResult = await dashResponse.Content
                .ReadFromJsonAsync<ApiResponse<DashboardSummary>>(_jsonOptions);
            var summary = dashResult?.Data;

            var layananList = new List<Layanan>();
            if (layananResponse.IsSuccessStatusCode)
            {
                var layResult = await layananResponse.Content
                    .ReadFromJsonAsync<ApiResponse<List<Layanan>>>(_jsonOptions);
                layananList = layResult?.Data ?? new List<Layanan>();
            }

            if (summary != null)
            {
                var summaryJson = JsonSerializer.Serialize(summary, _jsonOptions);
                if (!isAutoRefresh || summaryJson != _lastSummaryJson)
                {
                    _lastSummaryJson = summaryJson;
                    BindSummary(summary);
                }
            }

            if (layananResponse.IsSuccessStatusCode)
            {
                var servicesJson = JsonSerializer.Serialize(layananList, _jsonOptions);
                if (!isAutoRefresh || servicesJson != _lastServicesJson)
                {
                    _lastServicesJson = servicesJson;
                    BindServices(layananList);
                }
            }

            lblStatusInfo.Text = string.IsNullOrWhiteSpace(_userName)
                ? "Data dashboard berhasil dimuat dari server."
                : $"Selamat datang kembali, {_userName}! Data terbaru dari server.";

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

    private void BindSummary(DashboardSummary summary)
    {
        // 4 kartu statistik sesuai data asli dari GET /api/dashboard
        lblStatPesananValue.Text = summary.TotalPesanan.ToString("N0");
        lblStatPesananFoot.Text = $"{summary.PesananSelesai} selesai";

        lblStatPelangganValue.Text = summary.TotalPelanggan.ToString("N0");
        lblStatPelangganFoot.Text = $"{summary.TotalLayanan} layanan aktif";

        lblStatPendapatanValue.Text = $"Rp {summary.TotalPendapatan:N0}";
        lblStatPendapatanFoot.Text = $"{summary.TransaksiLunas} transaksi lunas";

        lblStatProsesValue.Text = summary.PerluDiproses.ToString("N0");
        lblStatProsesFoot.Text = $"Belum bayar: Rp {summary.TotalBelumBayar:N0}";

        // Tabel 5 pesanan terbaru (pertahankan baris terpilih & posisi scroll)
        int? selectedOrderId = dgvRecentOrders.SelectedRows.Count > 0 &&
                               dgvRecentOrders.SelectedRows[0].DataBoundItem is Pesanan selOrder
            ? selOrder.Id
            : null;
        int orderScroll = dgvRecentOrders.FirstDisplayedScrollingRowIndex;

        var recentOrders = summary.PesananTerbaru ?? new List<Pesanan>();
        dgvRecentOrders.DataSource = null;
        dgvRecentOrders.DataSource = recentOrders;
        lblOrdersEmpty.Visible = recentOrders.Count == 0;
        if (recentOrders.Count == 0)
        {
            lblOrdersEmpty.Text = "Belum ada pesanan masuk.";
        }
        else if (selectedOrderId.HasValue)
        {
            RestoreRowSelection(dgvRecentOrders, item => item is Pesanan p && p.Id == selectedOrderId.Value);
        }
        else
        {
            dgvRecentOrders.ClearSelection();
        }
        RestoreScroll(dgvRecentOrders, orderScroll);

        // Daftar aktivitas (maks. 3 pesanan terbaru, sama seperti Dashboard web)
        RenderActivities(recentOrders.Take(3).ToList());
    }

    private void BindServices(List<Layanan> services)
    {
        lblServicesCount.Text = $"{services.Count} layanan";

        string? selectedServiceName = dgvServices.SelectedRows.Count > 0 &&
                                        dgvServices.SelectedRows[0].DataBoundItem is LayananRingkasRow selSvc
            ? selSvc.Nama
            : null;
        int serviceScroll = dgvServices.FirstDisplayedScrollingRowIndex;

        var topServices = services.Take(5).Select(s =>
        {
            string perText = s.PerJumlah > 1 ? $"{s.PerJumlah} {s.Satuan}" : s.Satuan;
            return new LayananRingkasRow
            {
                Nama = s.Nama,
                Estimasi = $"{s.EstimasiHari} hari",
                Tarif = $"Rp {s.Harga:N0}/{perText}"
            };
        }).ToList();

        dgvServices.DataSource = null;
        dgvServices.DataSource = topServices;
        lblServicesEmpty.Visible = topServices.Count == 0;
        if (topServices.Count == 0)
        {
            lblServicesEmpty.Text = "Belum ada layanan tersedia.";
        }
        else if (!string.IsNullOrEmpty(selectedServiceName))
        {
            RestoreRowSelection(dgvServices, item => item is LayananRingkasRow r && r.Nama == selectedServiceName);
        }
        else
        {
            dgvServices.ClearSelection();
        }
        RestoreScroll(dgvServices, serviceScroll);
    }

    private static void RestoreRowSelection(DataGridView grid, Func<object?, bool> predicate)
    {
        grid.ClearSelection();
        for (int i = 0; i < grid.Rows.Count; i++)
        {
            if (predicate(grid.Rows[i].DataBoundItem))
            {
                grid.Rows[i].Selected = true;
                return;
            }
        }
    }

    private static void RestoreScroll(DataGridView grid, int scrollIndex)
    {
        if (scrollIndex >= 0 && scrollIndex < grid.RowCount)
        {
            try
            {
                grid.FirstDisplayedScrollingRowIndex = scrollIndex;
            }
            catch
            {
                // Abaikan bila grid belum siap/tersembunyi
            }
        }
    }

    private void RenderActivities(List<Pesanan> orders)
    {
        pnlActivityList.SuspendLayout();
        pnlActivityList.Controls.Clear();

        if (orders.Count == 0)
        {
            RenderEmptyActivity("Belum ada aktivitas pesanan.");
            pnlActivityList.ResumeLayout();
            return;
        }

        // Tambahkan dari belakang ke depan karena Dock = Top menumpuk ke atas
        for (int i = orders.Count - 1; i >= 0; i--)
        {
            var order = orders[i];
            bool isLunas = order.StatusBayar == "lunas";
            Color accentColor = isLunas
                ? Color.FromArgb(22, 132, 91)
                : Color.FromArgb(37, 99, 235);
            Color bgTint = isLunas
                ? Color.FromArgb(245, 251, 248)
                : Color.FromArgb(244, 248, 255);

            var item = new Panel
            {
                BackColor = bgTint,
                Dock = DockStyle.Top,
                Height = 56,
                Padding = new Padding(10, 6, 8, 6)
            };

            var bar = new Panel
            {
                BackColor = accentColor,
                Dock = DockStyle.Left,
                Width = 4
            };

            var lblTitle = new Label
            {
                AutoEllipsis = true,
                Dock = DockStyle.Top,
                Font = new Font("Segoe UI", 8.5F, FontStyle.Bold),
                ForeColor = Color.FromArgb(36, 57, 46),
                Height = 17,
                Padding = new Padding(8, 0, 0, 0),
                Text = $"{order.Nota} · {PesananHelper.LabelStatusCucian(order.StatusCucian)}",
                UseMnemonic = false
            };

            var lblDetail = new Label
            {
                AutoEllipsis = true,
                Dock = DockStyle.Top,
                Font = new Font("Segoe UI", 8F),
                ForeColor = Color.FromArgb(80, 96, 87),
                Height = 16,
                Padding = new Padding(8, 0, 0, 0),
                Text = $"{order.PelangganNama} · {order.LayananNama} (Rp {order.TotalHarga:N0})",
                UseMnemonic = false
            };

            var lblDate = new Label
            {
                AutoEllipsis = true,
                Dock = DockStyle.Top,
                Font = new Font("Segoe UI", 7.5F),
                ForeColor = Color.FromArgb(128, 143, 134),
                Height = 14,
                Padding = new Padding(8, 0, 0, 0),
                Text = PesananHelper.FormatTanggal(order.TanggalMasuk),
                UseMnemonic = false
            };

            item.Controls.Add(lblDate);
            item.Controls.Add(lblDetail);
            item.Controls.Add(lblTitle);
            item.Controls.Add(bar);

            var spacer = new Panel
            {
                BackColor = Color.White,
                Dock = DockStyle.Top,
                Height = 6
            };

            pnlActivityList.Controls.Add(spacer);
            pnlActivityList.Controls.Add(item);
        }

        pnlActivityList.ResumeLayout();
    }

    private void RenderEmptyActivity(string message)
    {
        pnlActivityList.Controls.Clear();
        pnlActivityList.Controls.Add(new Label
        {
            Dock = DockStyle.Fill,
            Font = new Font("Segoe UI", 8.5F),
            ForeColor = Color.FromArgb(128, 143, 134),
            Text = message,
            TextAlign = ContentAlignment.MiddleCenter
        });
    }

    private void ConfigureOrdersGrid()
    {
        dgvRecentOrders.AutoGenerateColumns = false;
        dgvRecentOrders.Columns.Clear();

        StyleGrid(dgvRecentOrders);

        dgvRecentOrders.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colDashNota",
            DataPropertyName = nameof(Pesanan.Nota),
            HeaderText = "Nota",
            FillWeight = 58
        });
        dgvRecentOrders.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colDashPelanggan",
            DataPropertyName = nameof(Pesanan.PelangganNama),
            HeaderText = "Pelanggan",
            FillWeight = 82
        });
        dgvRecentOrders.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colDashLayanan",
            DataPropertyName = nameof(Pesanan.LayananNama),
            HeaderText = "Layanan",
            FillWeight = 76
        });
        dgvRecentOrders.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colDashTotal",
            DataPropertyName = nameof(Pesanan.TotalHarga),
            HeaderText = "Total (Rp)",
            FillWeight = 62,
            DefaultCellStyle = new DataGridViewCellStyle { Format = "N0" }
        });
        dgvRecentOrders.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colDashBayar",
            DataPropertyName = nameof(Pesanan.StatusBayarDisplay),
            HeaderText = "Bayar",
            FillWeight = 54
        });
        dgvRecentOrders.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colDashStatus",
            DataPropertyName = nameof(Pesanan.StatusCucianDisplay),
            HeaderText = "Status",
            FillWeight = 68
        });
    }

    private void ConfigureServicesGrid()
    {
        dgvServices.AutoGenerateColumns = false;
        dgvServices.Columns.Clear();

        StyleGrid(dgvServices);

        dgvServices.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(LayananRingkasRow.Nama),
            HeaderText = "Layanan",
            FillWeight = 110
        });
        dgvServices.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(LayananRingkasRow.Estimasi),
            HeaderText = "Estimasi",
            FillWeight = 48
        });
        dgvServices.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(LayananRingkasRow.Tarif),
            HeaderText = "Tarif",
            FillWeight = 78
        });
    }

    private static void StyleGrid(DataGridView grid)
    {
        grid.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(240, 246, 242);
        grid.ColumnHeadersDefaultCellStyle.ForeColor = Color.FromArgb(48, 70, 58);
        grid.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        grid.DefaultCellStyle.SelectionBackColor = Color.FromArgb(234, 247, 240);
        grid.DefaultCellStyle.SelectionForeColor = Color.FromArgb(19, 132, 87);
        grid.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(250, 252, 251);
    }

    private void dgvRecentOrders_CellFormatting(object? sender, DataGridViewCellFormattingEventArgs e)
    {
        if (e.RowIndex < 0) return;
        if (dgvRecentOrders.Rows[e.RowIndex].DataBoundItem is not Pesanan p) return;

        var colName = dgvRecentOrders.Columns[e.ColumnIndex].Name;
        if (colName == "colDashNota")
        {
            e.CellStyle!.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
            e.CellStyle.ForeColor = Color.FromArgb(22, 132, 91);
        }
        else if (colName == "colDashBayar")
        {
            e.CellStyle!.Font = new Font("Segoe UI", 8F, FontStyle.Bold);
            e.CellStyle.ForeColor = p.StatusBayar == "lunas"
                ? Color.FromArgb(22, 132, 91)
                : Color.FromArgb(201, 74, 74);
        }
        else if (colName == "colDashStatus")
        {
            e.CellStyle!.Font = new Font("Segoe UI", 8F, FontStyle.Bold);
            e.CellStyle.ForeColor = p.StatusCucian switch
            {
                "selesai" => Color.FromArgb(22, 132, 91),
                "siap_diambil" => Color.FromArgb(13, 148, 136),
                "disetrika" => Color.FromArgb(180, 118, 16),
                "dicuci" => Color.FromArgb(37, 99, 235),
                _ => Color.FromArgb(92, 108, 99)
            };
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

    private void btnBuatPesanan_Click(object? sender, EventArgs e)
    {
        CreateOrderRequested?.Invoke(this, EventArgs.Empty);
    }

    private void btnLihatSemua_Click(object? sender, EventArgs e)
    {
        ViewAllOrdersRequested?.Invoke(this, EventArgs.Empty);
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
