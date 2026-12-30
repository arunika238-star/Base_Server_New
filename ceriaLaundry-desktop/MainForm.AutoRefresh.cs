using System.Net.Http.Json;
using System.Text.Json;
using CeriaLaundry.Desktop.Models;

namespace CeriaLaundry.Desktop;

public partial class MainForm
{
    private readonly System.Windows.Forms.Timer _autoRefresh = new() { Interval = 5000 };
    private bool _isAutoRefreshing;

    private void StartAutoRefresh()
    {
        _autoRefresh.Tick += async (_, _) => await AutoRefreshAsync();
        FormClosed += (_, _) => _autoRefresh.Stop();
        _autoRefresh.Start();
    }

    private async Task AutoRefreshAsync()
    {
        if (_isAutoRefreshing) return;
        _isAutoRefreshing = true;

        try
        {
            if (pnlLayanan.Visible) await RefreshLayananDiamAsync();
            else if (!IsStaffLoggedIn()) return;
            else if (ucDashboard.Visible) await ucDashboard.LoadDataAsync(true);
            else if (ucLaporan.Visible) await ucLaporan.LoadDataAsync(true);
            else if (ucProses.Visible) await ucProses.LoadDataAsync(true);
            else if (ucPembayaran.Visible) await ucPembayaran.LoadDataAsync(true);
            else if (pnlPelanggan.Visible) await RefreshPelangganDiamAsync();
            else if (pnlPesanan.Visible) await RefreshPesananDiamAsync();
        }
        catch (Exception)
        {
            // Tanpa popup; cukup ubah label status, lalu coba lagi 5 detik kemudian
            UpdateServerStatusBadge(false);
        }
        finally
        {
            _isAutoRefreshing = false;
        }
    }

    private async Task<List<T>> AmbilAsync<T>(string url)
    {
        var res = await _httpClient.GetFromJsonAsync<ApiResponse<List<T>>>(url, _jsonOptions);
        UpdateServerStatusBadge(true);
        return res?.Data ?? new List<T>();
    }

    private static bool Sama<T>(T a, T b) =>
        JsonSerializer.Serialize(a) == JsonSerializer.Serialize(b);

    // Isi ulang tabel tanpa kehilangan baris terpilih dan posisi scroll
    private static void IsiUlang(DataGridView grid, int selectedId, Action isi)
    {
        int posisi = grid.FirstDisplayedScrollingRowIndex;
        isi();
        grid.ClearSelection();

        foreach (DataGridViewRow row in grid.Rows)
        {
            int id = row.DataBoundItem switch
            {
                Layanan l => l.Id,
                Pelanggan p => p.Id,
                Pesanan s => s.Id,
                _ => 0
            };
            if (id == selectedId) row.Selected = true;
        }

        if (posisi >= 0 && posisi < grid.Rows.Count)
            grid.FirstDisplayedScrollingRowIndex = posisi;
    }

    private async Task RefreshLayananDiamAsync()
    {
        var baru = await AmbilAsync<Layanan>("layanan");
        if (dgvLayanan.DataSource is List<Layanan> lama && Sama(lama, baru)) return;

        IsiUlang(dgvLayanan, _selectedLayananId, () => dgvLayanan.DataSource = baru);
        lblLayananCount.Text = $"{baru.Count} layanan ditemukan";
    }

    private async Task RefreshPelangganDiamAsync()
    {
        var baru = await AmbilAsync<Pelanggan>("pelanggan");
        if (!IsStaffLoggedIn() || Sama(_allPelanggan, baru)) return;

        _allPelanggan = baru;
        IsiUlang(dgvPelanggan, _selectedPelangganId, ApplyPelangganFilter);
    }

    private async Task RefreshPesananDiamAsync()
    {
        var pesanan = await AmbilAsync<Pesanan>("pesanan");
        var pelanggan = await AmbilAsync<Pelanggan>("pelanggan");
        var layanan = await AmbilAsync<Layanan>("layanan");
        if (!IsStaffLoggedIn()) return;

        // Pilihan pelanggan dan layanan di form pesanan baru
        if (!cmbPesPelanggan.DroppedDown && !cmbPesLayanan.DroppedDown &&
            (!Sama(_pesananCustomers, pelanggan) || !Sama(_pesananServices, layanan)))
        {
            _pesananCustomers = pelanggan;
            _pesananServices = layanan;
            PopulatePesananFormDropdowns();
        }

        if (Sama(_allPesanan, pesanan)) return;

        var lama = _allPesanan.FirstOrDefault(p => p.Id == _selectedPesananId);
        bool belumDiubah =
            !cmbPesStatusCucian.DroppedDown && !cmbPesStatusBayar.DroppedDown &&
            (cmbPesStatusCucian.SelectedItem as StatusOption)?.Value == lama?.StatusCucian &&
            (cmbPesStatusBayar.SelectedItem as StatusOption)?.Value == lama?.StatusBayar;

        _allPesanan = pesanan;
        IsiUlang(dgvPesanan, _selectedPesananId, ApplyPesananFilter);

        if (_selectedPesananId == 0) return;
        var terbaru = _allPesanan.FirstOrDefault(p => p.Id == _selectedPesananId);
        if (terbaru == null) ResetPesananSelection();
        else if (belumDiubah) ShowPesananDetail(terbaru);
    }
}