using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using CeriaLaundry.Desktop.Models;

namespace CeriaLaundry.Desktop.Controls;

public partial class PembayaranControl : UserControl
{
    private HttpClient? _httpClient;
    private JsonSerializerOptions? _jsonOptions;
    private bool _isLoggedIn;
    private bool _isLoading;
    private bool _isConfirmingPayment;
    private string? _lastOrdersJson;
    private List<Pesanan> _allOrders = new();
    private int _selectedOrderId = 0;

    // Event agar MainForm memperbarui indikator status API di header
    public event Action<bool>? ApiConnectionChanged;

    public PembayaranControl()
    {
        InitializeComponent();
        ConfigureGrid();
        InitFilterDropdown();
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
        UpdateActionButtonState();
        if (!isLoggedIn)
        {
            lblCount.Text = "Perlu login";
            lblActionHint.Text =
                "Silakan login terlebih dahulu sebagai Staf atau Owner di panel kiri bawah " +
                "untuk memantau dan mengonfirmasi pembayaran.";
        }
        else if (_selectedOrderId == 0)
        {
            lblActionHint.Text =
                "Pilih salah satu pesanan pada daftar di sebelah kiri untuk melihat detail tagihan.";
        }
    }

    public void ClearData()
    {
        _allOrders.Clear();
        _lastOrdersJson = null;
        _selectedOrderId = 0;
        dgvPembayaran.DataSource = null;

        lblStatTotalValue.Text = "0";
        lblStatBelumValue.Text = "0";
        lblStatLunasValue.Text = "0";
        lblCount.Text = _isLoggedIn ? "0 pesanan" : "Perlu login";

        ResetDetailPanel();
    }

    private void ConfigureGrid()
    {
        dgvPembayaran.AutoGenerateColumns = false;
        dgvPembayaran.Columns.Clear();

        dgvPembayaran.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(240, 246, 242);
        dgvPembayaran.ColumnHeadersDefaultCellStyle.ForeColor = Color.FromArgb(48, 70, 58);
        dgvPembayaran.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        dgvPembayaran.DefaultCellStyle.SelectionBackColor = Color.FromArgb(234, 247, 240);
        dgvPembayaran.DefaultCellStyle.SelectionForeColor = Color.FromArgb(19, 132, 87);
        dgvPembayaran.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(250, 252, 251);

        dgvPembayaran.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colNota",
            DataPropertyName = nameof(Pesanan.Nota),
            HeaderText = "Nota",
            FillWeight = 62
        });
        dgvPembayaran.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colPelanggan",
            DataPropertyName = nameof(Pesanan.PelangganNama),
            HeaderText = "Pelanggan",
            FillWeight = 95
        });
        dgvPembayaran.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colLayanan",
            DataPropertyName = nameof(Pesanan.LayananNama),
            HeaderText = "Layanan",
            FillWeight = 85
        });
        dgvPembayaran.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colTanggal",
            DataPropertyName = nameof(Pesanan.TanggalMasuk),
            HeaderText = "Tanggal",
            FillWeight = 68
        });
        dgvPembayaran.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colTotal",
            DataPropertyName = nameof(Pesanan.TotalHarga),
            HeaderText = "Total (Rp)",
            FillWeight = 68,
            DefaultCellStyle = new DataGridViewCellStyle { Format = "N0" }
        });
        dgvPembayaran.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colStatus",
            DataPropertyName = nameof(Pesanan.StatusBayarDisplay),
            HeaderText = "Status",
            FillWeight = 68
        });
    }

    private void InitFilterDropdown()
    {
        cmbFilterBayar.Items.Clear();
        cmbFilterBayar.Items.Add(new StatusOption { Value = "semua", Label = "Semua Status" });
        foreach (var opt in PesananHelper.DaftarStatusBayar)
        {
            cmbFilterBayar.Items.Add(opt);
        }
        cmbFilterBayar.SelectedIndex = 0;
    }

    // Mengambil daftar pesanan dari GET /api/pesanan (sama seperti PembayaranPage.tsx)
    public async Task LoadDataAsync(bool isAutoRefresh = false)
    {
        if (_httpClient == null || _jsonOptions == null || _isLoading) return;
        if (isAutoRefresh && _isConfirmingPayment) return;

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
                    $"Gagal Memuat Pembayaran ({(int)response.StatusCode})",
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
                _allOrders = nextOrders;
                _lastOrdersJson = nextJson;

                UpdateStats();
                ApplyFilter();

                if (_selectedOrderId != 0)
                {
                    var existing = _allOrders.FirstOrDefault(p => p.Id == _selectedOrderId);
                    if (existing != null)
                        ShowOrderDetail(existing);
                    else
                        ResetDetailPanel();
                }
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

    private void UpdateStats()
    {
        int total = _allOrders.Count;
        int belum = _allOrders.Count(o => o.StatusBayar != "lunas");
        int lunas = _allOrders.Count(o => o.StatusBayar == "lunas");

        lblStatTotalValue.Text = total.ToString();
        lblStatBelumValue.Text = belum.ToString();
        lblStatLunasValue.Text = lunas.ToString();
    }

    private void ApplyFilter()
    {
        var query = txtCari.Text.Trim();
        var filterStatus = (cmbFilterBayar.SelectedItem as StatusOption)?.Value ?? "semua";

        var filtered = _allOrders.Where(p =>
        {
            if (filterStatus == "belum" && p.StatusBayar == "lunas") return false;
            if (filterStatus == "lunas" && p.StatusBayar != "lunas") return false;
            if (string.IsNullOrEmpty(query)) return true;

            return $"{p.Nota} {p.PelangganNama} {p.LayananNama} {p.Pelanggan?.Telepon}"
                .Contains(query, StringComparison.OrdinalIgnoreCase);
        }).ToList();

        int scrollIndex = dgvPembayaran.FirstDisplayedScrollingRowIndex;

        dgvPembayaran.DataSource = null;
        dgvPembayaran.DataSource = filtered;

        lblCount.Text = _isLoggedIn
            ? $"{filtered.Count} transaksi"
            : "Perlu login";

        // Pertahankan sorotan baris bila pesanan terpilih masih tampil; jangan pilih baris 0 otomatis
        dgvPembayaran.ClearSelection();
        if (_selectedOrderId != 0)
        {
            for (int i = 0; i < dgvPembayaran.Rows.Count; i++)
            {
                if (dgvPembayaran.Rows[i].DataBoundItem is Pesanan item && item.Id == _selectedOrderId)
                {
                    dgvPembayaran.Rows[i].Selected = true;
                    break;
                }
            }
        }

        if (scrollIndex >= 0 && scrollIndex < dgvPembayaran.RowCount)
        {
            try
            {
                dgvPembayaran.FirstDisplayedScrollingRowIndex = scrollIndex;
            }
            catch
            {
                // Abaikan bila grid belum siap/tersembunyi
            }
        }
    }

    private void dgvPembayaran_CellFormatting(object? sender, DataGridViewCellFormattingEventArgs e)
    {
        if (e.RowIndex < 0) return;
        if (dgvPembayaran.Rows[e.RowIndex].DataBoundItem is not Pesanan p) return;

        var colName = dgvPembayaran.Columns[e.ColumnIndex].Name;
        if (colName == "colNota")
        {
            e.CellStyle!.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
            e.CellStyle.ForeColor = Color.FromArgb(22, 132, 91);
        }
        else if (colName == "colTanggal")
        {
            e.Value = PesananHelper.FormatTanggal(p.TanggalMasuk);
            e.FormattingApplied = true;
        }
        else if (colName == "colStatus")
        {
            e.CellStyle!.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
            e.CellStyle.ForeColor = p.StatusBayar == "lunas"
                ? Color.FromArgb(22, 132, 91)
                : Color.FromArgb(201, 74, 74);
        }
    }

    private void dgvPembayaran_CellClick(object? sender, DataGridViewCellEventArgs e)
    {
        if (e.RowIndex < 0) return;
        if (dgvPembayaran.Rows[e.RowIndex].DataBoundItem is Pesanan order)
        {
            ShowOrderDetail(order);
        }
    }

    private void ShowOrderDetail(Pesanan order)
    {
        _selectedOrderId = order.Id;

        bool isPaid = order.StatusBayar == "lunas";
        lblDetailBadge.Text = isPaid ? "LUNAS" : "BELUM BAYAR";
        lblDetailBadge.BackColor = isPaid
            ? Color.FromArgb(233, 247, 239)
            : Color.FromArgb(255, 240, 239);
        lblDetailBadge.ForeColor = isPaid
            ? Color.FromArgb(22, 132, 91)
            : Color.FromArgb(201, 74, 74);

        string tgl = PesananHelper.FormatTanggal(order.TanggalMasuk);
        string telp = !string.IsNullOrWhiteSpace(order.Pelanggan?.Telepon)
            ? $" ({order.Pelanggan.Telepon})"
            : string.Empty;
        string metode = PesananHelper.LabelMetodeLayanan(order.MetodeLayanan);
        string waktuBayar = order.WaktuBayar == "bayar_kurir"
            ? "Tunai ke Kurir"
            : "Tunai di Outlet";

        lblDetailNota.Text = $"Nota: {order.Nota}  ·  Masuk: {tgl}";
        lblDetailPelanggan.Text = $"Pelanggan: {order.PelangganNama}{telp}";
        lblDetailLayanan.Text = $"Layanan: {order.LayananNama} ({order.JumlahDisplay})";
        lblDetailMetode.Text = $"Metode: {metode}  ·  Pembayaran: {waktuBayar}";
        lblDetailStatusCucian.Text =
            $"Proses Cucian: {order.StatusCucianDisplay}  ·  Kasir: {order.Staf?.Nama ?? "-"}";

        var extras = new List<string>();
        if (!string.IsNullOrWhiteSpace(order.AlamatAntar))
            extras.Add($"Alamat: {order.AlamatAntar}");
        if (order.BiayaAntar > 0)
            extras.Add($"Ongkir: Rp {order.BiayaAntar:N0}");
        if (!string.IsNullOrWhiteSpace(order.Catatan))
            extras.Add($"Catatan: {order.Catatan}");

        lblDetailExtra.Text = extras.Count > 0
            ? string.Join(" | ", extras)
            : "Info tambahan: Tidak ada catatan/alamat antar.";

        lblDetailTotal.Text = $"Rp {order.TotalHarga:N0}";

        UpdateActionButtonState();
    }

    private void ResetDetailPanel()
    {
        _selectedOrderId = 0;

        lblDetailBadge.Text = "-";
        lblDetailBadge.BackColor = Color.FromArgb(240, 244, 242);
        lblDetailBadge.ForeColor = Color.FromArgb(101, 116, 107);

        lblDetailNota.Text = "Nota: -";
        lblDetailPelanggan.Text = "Pelanggan: -";
        lblDetailLayanan.Text = "Layanan: -";
        lblDetailMetode.Text = "Metode: -  ·  Pembayaran: -";
        lblDetailStatusCucian.Text = "Proses Cucian: -  ·  Kasir: -";
        lblDetailExtra.Text = "Info tambahan: -";
        lblDetailTotal.Text = "Rp 0";

        dgvPembayaran.ClearSelection();
        UpdateActionButtonState();
    }

    private void UpdateActionButtonState()
    {
        if (!_isLoggedIn)
        {
            btnTandaiLunas.Enabled = false;
            btnTandaiLunas.Text = "Tandai Lunas";
            btnTandaiLunas.BackColor = Color.FromArgb(196, 210, 202);
            btnTandaiLunas.ForeColor = Color.White;
            return;
        }

        var selected = _allOrders.FirstOrDefault(o => o.Id == _selectedOrderId);
        if (selected == null)
        {
            btnTandaiLunas.Enabled = false;
            btnTandaiLunas.Text = "Tandai Lunas";
            btnTandaiLunas.BackColor = Color.FromArgb(196, 210, 202);
            btnTandaiLunas.ForeColor = Color.White;
            lblActionHint.Text =
                "Pilih salah satu pesanan pada daftar di sebelah kiri untuk melihat detail tagihan.";
            return;
        }

        if (selected.StatusBayar == "lunas")
        {
            btnTandaiLunas.Enabled = false;
            btnTandaiLunas.Text = "Sudah Lunas";
            btnTandaiLunas.BackColor = Color.FromArgb(233, 247, 239);
            btnTandaiLunas.ForeColor = Color.FromArgb(22, 132, 91);
            lblActionHint.Text = $"Pembayaran pesanan {selected.Nota} sudah dikonfirmasi lunas.";
        }
        else
        {
            btnTandaiLunas.Enabled = true;
            btnTandaiLunas.Text = "Tandai Lunas";
            btnTandaiLunas.BackColor = Color.FromArgb(22, 132, 91);
            btnTandaiLunas.ForeColor = Color.White;
            lblActionHint.Text =
                $"Klik \"Tandai Lunas\" setelah pembayaran sebesar Rp {selected.TotalHarga:N0} diterima.";
        }
    }

    // Mengonfirmasi pembayaran lewat PATCH /api/pesanan/:id/status (hanya ubah statusBayar)
    private async void btnTandaiLunas_Click(object? sender, EventArgs e)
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

        if (_httpClient == null || _jsonOptions == null) return;

        var selected = _allOrders.FirstOrDefault(o => o.Id == _selectedOrderId);
        if (selected == null)
        {
            MessageBox.Show(
                "Pilih salah satu pesanan pada daftar di sebelah kiri terlebih dahulu.",
                "Pilih Pesanan",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            return;
        }

        if (selected.StatusBayar == "lunas") return;

        _isConfirmingPayment = true;
        DialogResult confirm;
        try
        {
            confirm = MessageBox.Show(
                $"Konfirmasi pembayaran LUNAS untuk pesanan {selected.Nota} ({selected.PelangganNama}) " +
                $"sebesar Rp {selected.TotalHarga:N0}?",
                "Konfirmasi Pembayaran",
                MessageBoxButtons.YesNo,
                MessageBoxIcon.Question
            );
        }
        finally
        {
            if (!_isLoggedIn) _isConfirmingPayment = false;
        }
        if (confirm != DialogResult.Yes)
        {
            _isConfirmingPayment = false;
            return;
        }

        try
        {
            btnTandaiLunas.Enabled = false;
            btnTandaiLunas.Text = "Memproses...";

            var payload = new { statusBayar = "lunas" };
            var response = await _httpClient.PatchAsJsonAsync(
                $"pesanan/{selected.Id}/status",
                payload,
                _jsonOptions
            );

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content
                    .ReadFromJsonAsync<ApiResponse<Pesanan>>(_jsonOptions);
                var updated = result?.Data;

                int idx = _allOrders.FindIndex(p => p.Id == selected.Id);
                if (idx >= 0)
                {
                    if (updated != null)
                        _allOrders[idx] = updated;
                    else
                        _allOrders[idx].StatusBayar = "lunas";
                }

                _lastOrdersJson = JsonSerializer.Serialize(_allOrders, _jsonOptions);
                ApiConnectionChanged?.Invoke(true);
                UpdateStats();
                ApplyFilter();
                ShowOrderDetail(updated ?? _allOrders[idx]);

                MessageBox.Show(
                    $"Pembayaran {selected.Nota} berhasil dikonfirmasi lunas.",
                    "Pembayaran Lunas",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
            }
            else if (response.StatusCode == HttpStatusCode.NotFound)
            {
                MessageBox.Show(
                    "Pesanan tidak ditemukan di server (404).",
                    "Tidak Ditemukan",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Warning
                );
                UpdateActionButtonState();
            }
            else
            {
                var errMsg = await ReadErrorMessageAsync(response);
                MessageBox.Show(
                    errMsg,
                    $"Gagal Memperbarui Pembayaran ({(int)response.StatusCode})",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Warning
                );
                UpdateActionButtonState();
            }
        }
        catch (HttpRequestException ex)
        {
            ApiConnectionChanged?.Invoke(false);
            MessageBox.Show(
                $"Gagal terhubung ke server REST API.\n\nDetail: {ex.Message}",
                "Koneksi Gagal",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
            UpdateActionButtonState();
        }
        finally
        {
            _isConfirmingPayment = false;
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

    private void cmbFilterBayar_SelectedIndexChanged(object? sender, EventArgs e)
    {
        ApplyFilter();
    }

    private void txtCari_TextChanged(object? sender, EventArgs e)
    {
        ApplyFilter();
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
