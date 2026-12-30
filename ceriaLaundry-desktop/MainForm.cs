using System.Globalization;
using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using CeriaLaundry.Desktop.Models;

namespace CeriaLaundry.Desktop;

public partial class MainForm : Form
{
    // Satu instance static HttpClient (mengikuti modul PDF agar tidak terjadi Socket Exhaustion)
    private static readonly HttpClient _httpClient = new()
    {
        BaseAddress = new Uri("http://localhost:3000/api/")
    };

    // Menjembatani camelCase (Node.js Express) dengan PascalCase (C#)
    private static readonly JsonSerializerOptions _jsonOptions =
        new(JsonSerializerDefaults.Web);

    // Menyimpan ID layanan yang sedang dipilih (0 = mode tambah baru)
    private int _selectedLayananId = 0;

    // Menyimpan ID pelanggan yang sedang dipilih (0 = mode tambah baru)
    private int _selectedPelangganId = 0;

    // Daftar pelanggan terakhir dari server (untuk fitur pencarian instan di tabel)
    private List<Pelanggan> _allPelanggan = new();

    // State menu Pesanan
    private int _selectedPesananId = 0;
    private List<Pesanan> _allPesanan = new();
    private List<Pelanggan> _pesananCustomers = new();
    private List<Layanan> _pesananServices = new();

    // Menyimpan sesi login staf/owner (JWT Bearer token)
    private string? _token = null;
    private Staf? _currentUser = null;

    // Pembungkus tampilan item ComboBox untuk form Buat Pesanan
    private sealed record PelangganOption(Pelanggan Data)
    {
        public override string ToString() => $"{Data.Nama} ({Data.Telepon})";
    }

    private sealed record LayananOption(Layanan Data)
    {
        public override string ToString()
        {
            string perText = Data.PerJumlah > 1 ? $"{Data.PerJumlah} {Data.Satuan}" : Data.Satuan;
            return $"{Data.Nama} — Rp {Data.Harga:N0}/{perText}";
        }
    }

    public MainForm()
    {
        InitializeComponent();
        ConfigureLayananGrid();
        ConfigurePelangganGrid();
        ConfigurePesananGrid();
        InitPesananDropdowns();
        ConfigureDashboardControl();
        ConfigureLaporanControl();
        ConfigureProsesControl();
        ConfigurePembayaranControl();
        HighlightActiveMenu(btnMenuLayanan);
        StartAutoRefresh();
        
    }

    private void ConfigurePembayaranControl()
    {
        ucPembayaran.ConfigureApi(_httpClient, _jsonOptions);
        ucPembayaran.ApiConnectionChanged += UpdateServerStatusBadge;
    }

    private void ConfigureProsesControl()
    {
        ucProses.ConfigureApi(_httpClient, _jsonOptions);
        ucProses.ApiConnectionChanged += UpdateServerStatusBadge;
    }

    private void ConfigureLaporanControl()
    {
        ucLaporan.ConfigureApi(_httpClient, _jsonOptions);
        ucLaporan.ApiConnectionChanged += UpdateServerStatusBadge;
    }

    private void ConfigureDashboardControl()
    {
        ucDashboard.ConfigureApi(_httpClient, _jsonOptions);
        ucDashboard.CreateOrderRequested += async (_, _) => await OpenPesananMenuAsync();
        ucDashboard.ViewAllOrdersRequested += async (_, _) => await OpenPesananMenuAsync();
        ucDashboard.ApiConnectionChanged += UpdateServerStatusBadge;
    }

    private void UpdateServerStatusBadge(bool connected)
    {
        if (connected)
        {
            lblServerStatus.Text = "API Terhubung (localhost:3000)";
            lblServerStatus.BackColor = Color.FromArgb(233, 247, 239);
            lblServerStatus.ForeColor = Color.FromArgb(22, 132, 91);
        }
        else
        {
            lblServerStatus.Text = "API Belum Terhubung";
            lblServerStatus.BackColor = Color.FromArgb(255, 240, 239);
            lblServerStatus.ForeColor = Color.FromArgb(201, 74, 74);
        }
    }

    private async Task OpenPesananMenuAsync()
    {
        HighlightActiveMenu(btnMenuPesanan);
        ShowPesananPanel();
        if (IsStaffLoggedIn())
        {
            await LoadPesananBundleAsync();
        }
        else
        {
            lblPesananCount.Text = "Perlu login";
        }
    }

    // Menyiapkan kolom DataGridView agar rapi dan mudah dibaca
    private void ConfigureLayananGrid()
    {
        dgvLayanan.AutoGenerateColumns = false;
        dgvLayanan.Columns.Clear();

        dgvLayanan.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(240, 246, 242);
        dgvLayanan.ColumnHeadersDefaultCellStyle.ForeColor = Color.FromArgb(48, 70, 58);
        dgvLayanan.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        dgvLayanan.DefaultCellStyle.SelectionBackColor = Color.FromArgb(234, 247, 240);
        dgvLayanan.DefaultCellStyle.SelectionForeColor = Color.FromArgb(19, 132, 87);
        dgvLayanan.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(250, 252, 251);

        dgvLayanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Layanan.Id),
            HeaderText = "ID",
            FillWeight = 35
        });
        dgvLayanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Layanan.Nama),
            HeaderText = "Nama Layanan",
            FillWeight = 120
        });
        dgvLayanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Layanan.Harga),
            HeaderText = "Harga (Rp)",
            FillWeight = 75,
            DefaultCellStyle = new DataGridViewCellStyle { Format = "N0" }
        });
        dgvLayanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Layanan.Satuan),
            HeaderText = "Satuan",
            FillWeight = 45
        });
        dgvLayanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Layanan.PerJumlah),
            HeaderText = "Per",
            FillWeight = 38
        });
        dgvLayanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Layanan.EstimasiHari),
            HeaderText = "Estimasi (Hari)",
            FillWeight = 62
        });
    }

    // Menyiapkan kolom DataGridView pelanggan
    private void ConfigurePelangganGrid()
    {
        dgvPelanggan.AutoGenerateColumns = false;
        dgvPelanggan.Columns.Clear();

        dgvPelanggan.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(240, 246, 242);
        dgvPelanggan.ColumnHeadersDefaultCellStyle.ForeColor = Color.FromArgb(48, 70, 58);
        dgvPelanggan.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        dgvPelanggan.DefaultCellStyle.SelectionBackColor = Color.FromArgb(234, 247, 240);
        dgvPelanggan.DefaultCellStyle.SelectionForeColor = Color.FromArgb(19, 132, 87);
        dgvPelanggan.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(250, 252, 251);

        dgvPelanggan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Pelanggan.Id),
            HeaderText = "ID",
            FillWeight = 32
        });
        dgvPelanggan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Pelanggan.Nama),
            HeaderText = "Nama Pelanggan",
            FillWeight = 110
        });
        dgvPelanggan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Pelanggan.Telepon),
            HeaderText = "No. Telepon",
            FillWeight = 85
        });
        dgvPelanggan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Pelanggan.Alamat),
            HeaderText = "Alamat",
            FillWeight = 120
        });
        dgvPelanggan.Columns.Add(new DataGridViewTextBoxColumn
        {
            DataPropertyName = nameof(Pelanggan.JumlahPesanan),
            HeaderText = "Pesanan",
            FillWeight = 50
        });
    }

    // Menyiapkan kolom DataGridView pesanan
    private void ConfigurePesananGrid()
    {
        dgvPesanan.AutoGenerateColumns = false;
        dgvPesanan.Columns.Clear();

        dgvPesanan.ColumnHeadersDefaultCellStyle.BackColor = Color.FromArgb(240, 246, 242);
        dgvPesanan.ColumnHeadersDefaultCellStyle.ForeColor = Color.FromArgb(48, 70, 58);
        dgvPesanan.ColumnHeadersDefaultCellStyle.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        dgvPesanan.DefaultCellStyle.SelectionBackColor = Color.FromArgb(234, 247, 240);
        dgvPesanan.DefaultCellStyle.SelectionForeColor = Color.FromArgb(19, 132, 87);
        dgvPesanan.AlternatingRowsDefaultCellStyle.BackColor = Color.FromArgb(250, 252, 251);

        dgvPesanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colPesNota",
            DataPropertyName = nameof(Pesanan.Nota),
            HeaderText = "Nota",
            FillWeight = 58
        });
        dgvPesanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colPesPelanggan",
            DataPropertyName = nameof(Pesanan.PelangganNama),
            HeaderText = "Pelanggan",
            FillWeight = 90
        });
        dgvPesanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colPesLayanan",
            DataPropertyName = nameof(Pesanan.LayananNama),
            HeaderText = "Layanan",
            FillWeight = 85
        });
        dgvPesanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colPesJumlah",
            DataPropertyName = nameof(Pesanan.JumlahDisplay),
            HeaderText = "Jumlah",
            FillWeight = 48
        });
        dgvPesanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colPesTotal",
            DataPropertyName = nameof(Pesanan.TotalHarga),
            HeaderText = "Total (Rp)",
            FillWeight = 62,
            DefaultCellStyle = new DataGridViewCellStyle { Format = "N0" }
        });
        dgvPesanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colPesBayar",
            DataPropertyName = nameof(Pesanan.StatusBayarDisplay),
            HeaderText = "Bayar",
            FillWeight = 66
        });
        dgvPesanan.Columns.Add(new DataGridViewTextBoxColumn
        {
            Name = "colPesStatus",
            DataPropertyName = nameof(Pesanan.StatusCucianDisplay),
            HeaderText = "Status",
            FillWeight = 78
        });
    }

    private void InitPesananDropdowns()
    {
        cmbFilterStatusPesanan.Items.Clear();
        cmbFilterStatusPesanan.Items.Add(new StatusOption { Value = "semua", Label = "Semua Status" });
        foreach (var opt in PesananHelper.DaftarStatusCucian)
            cmbFilterStatusPesanan.Items.Add(opt);
        cmbFilterStatusPesanan.SelectedIndex = 0;

        cmbPesStatusCucian.Items.Clear();
        foreach (var opt in PesananHelper.DaftarStatusCucian)
            cmbPesStatusCucian.Items.Add(opt);
        cmbPesStatusCucian.SelectedIndex = 0;

        cmbPesStatusBayar.Items.Clear();
        foreach (var opt in PesananHelper.DaftarStatusBayar)
            cmbPesStatusBayar.Items.Add(opt);
        cmbPesStatusBayar.SelectedIndex = 0;

        cmbPesBayar.Items.Clear();
        foreach (var opt in PesananHelper.DaftarStatusBayar)
            cmbPesBayar.Items.Add(opt);
        cmbPesBayar.SelectedIndex = 0;
    }

    private async void MainForm_Load(object sender, EventArgs e)
    {
        if (cmbSatuan.Items.Count > 0)
            cmbSatuan.SelectedIndex = 0;

        await LoadLayananAsync();
    }

    // ==================== NAVIGASI SIDEBAR (SATU JENDELA) ====================

    private async void MenuButton_Click(object? sender, EventArgs e)
    {
        if (sender is not Button clicked) return;

        HighlightActiveMenu(clicked);

        if (clicked == btnMenuDashboard)
        {
            ShowDashboardPanel();
            if (IsStaffLoggedIn())
            {
                await ucDashboard.LoadDataAsync();
            }
            else
            {
                ucDashboard.ClearData();
            }
        }
        else if (clicked == btnMenuLaporan)
        {
            ShowLaporanPanel();
            if (IsStaffLoggedIn())
            {
                await ucLaporan.LoadDataAsync();
            }
            else
            {
                ucLaporan.ClearData();
            }
        }
        else if (clicked == btnMenuPembayaran)
        {
            ShowPembayaranPanel();
            if (IsStaffLoggedIn())
            {
                await ucPembayaran.LoadDataAsync();
            }
            else
            {
                ucPembayaran.ClearData();
            }
        }
        else if (clicked == btnMenuProses)
        {
            ShowProsesPanel();
            if (IsStaffLoggedIn())
            {
                await ucProses.LoadDataAsync();
            }
            else
            {
                ucProses.ClearData();
            }
        }
        else if (clicked == btnMenuLayanan)
        {
            ShowLayananPanel();
        }
        else if (clicked == btnMenuPelanggan)
        {
            ShowPelangganPanel();
            if (IsStaffLoggedIn())
            {
                await LoadPelangganAsync();
            }
            else
            {
                lblPelangganCount.Text = "Perlu login";
            }
        }
        else if (clicked == btnMenuPesanan)
        {
            await OpenPesananMenuAsync();
        }
        else
        {
            lblPageTitle.Text = clicked.Text;
            lblPageSubtitle.Text = "Akan ditambahkan pada tahap berikutnya.";
            lblPlaceholderTitle.Text = $"Menu {clicked.Text}";
            lblPlaceholderDesc.Text =
                $"Menu {clicked.Text} sudah disiapkan di samping dan akan kita kerjakan " +
                "pada tahap berikutnya setelah menu Layanan, Pelanggan, dan Pesanan selesai Anda coba.";
            pnlLayanan.Visible = false;
            pnlPelanggan.Visible = false;
            pnlPesanan.Visible = false;
            ucDashboard.Visible = false;
            ucLaporan.Visible = false;
            ucProses.Visible = false;
            ucPembayaran.Visible = false;
            pnlPlaceholder.Visible = true;
        }
    }

    private void ShowPembayaranPanel()
    {
        lblPageTitle.Text = "Pembayaran";
        lblPageSubtitle.Text = "Pantau pembayaran masuk dan konfirmasi transaksi pelanggan.";
        pnlPlaceholder.Visible = false;
        ucDashboard.Visible = false;
        ucLaporan.Visible = false;
        ucProses.Visible = false;
        pnlLayanan.Visible = false;
        pnlPelanggan.Visible = false;
        pnlPesanan.Visible = false;
        ucPembayaran.Visible = true;
    }

    private void ShowDashboardPanel()
    {
        lblPageTitle.Text = "Dashboard";
        lblPageSubtitle.Text = "Ringkasan operasional Laundry Ceria dari server REST API.";
        pnlPlaceholder.Visible = false;
        ucLaporan.Visible = false;
        ucProses.Visible = false;
        ucPembayaran.Visible = false;
        pnlLayanan.Visible = false;
        pnlPelanggan.Visible = false;
        pnlPesanan.Visible = false;
        ucDashboard.Visible = true;
    }

    private void ShowLaporanPanel()
    {
        lblPageTitle.Text = "Laporan & Pendapatan";
        lblPageSubtitle.Text = "Pantau performa transaksi dan pendapatan Laundry Ceria.";
        pnlPlaceholder.Visible = false;
        ucDashboard.Visible = false;
        ucProses.Visible = false;
        ucPembayaran.Visible = false;
        pnlLayanan.Visible = false;
        pnlPelanggan.Visible = false;
        pnlPesanan.Visible = false;
        ucLaporan.Visible = true;
    }

    private void ShowProsesPanel()
    {
        lblPageTitle.Text = "Proses Pengerjaan";
        lblPageSubtitle.Text = "Perbarui tahapan pengerjaan agar setiap cucian selesai tepat waktu.";
        pnlPlaceholder.Visible = false;
        ucDashboard.Visible = false;
        ucLaporan.Visible = false;
        ucPembayaran.Visible = false;
        pnlLayanan.Visible = false;
        pnlPelanggan.Visible = false;
        pnlPesanan.Visible = false;
        ucProses.Visible = true;
    }

    private void btnMenuLayanan_Click(object? sender, EventArgs e)
    {
        HighlightActiveMenu(btnMenuLayanan);
        ShowLayananPanel();
    }

    private void ShowLayananPanel()
    {
        lblPageTitle.Text = "Jenis Layanan";
        lblPageSubtitle.Text = "Kelola daftar layanan, harga, satuan, dan estimasi hari dari server REST API.";
        pnlPlaceholder.Visible = false;
        ucDashboard.Visible = false;
        ucLaporan.Visible = false;
        ucProses.Visible = false;
        ucPembayaran.Visible = false;
        pnlPelanggan.Visible = false;
        pnlPesanan.Visible = false;
        pnlLayanan.Visible = true;
    }

    private void ShowPelangganPanel()
    {
        lblPageTitle.Text = "Data Pelanggan";
        lblPageSubtitle.Text = "Kelola informasi pelanggan Laundry Ceria langsung dari server REST API.";
        pnlPlaceholder.Visible = false;
        ucDashboard.Visible = false;
        ucLaporan.Visible = false;
        ucProses.Visible = false;
        ucPembayaran.Visible = false;
        pnlLayanan.Visible = false;
        pnlPesanan.Visible = false;
        pnlPelanggan.Visible = true;
    }

    private void ShowPesananPanel()
    {
        lblPageTitle.Text = "Pesanan Laundry";
        lblPageSubtitle.Text = "Buat, cari, filter, ubah status, dan kelola seluruh pesanan pelanggan.";
        pnlPlaceholder.Visible = false;
        ucDashboard.Visible = false;
        ucLaporan.Visible = false;
        ucProses.Visible = false;
        ucPembayaran.Visible = false;
        pnlLayanan.Visible = false;
        pnlPelanggan.Visible = false;
        pnlPesanan.Visible = true;
    }

    private void HighlightActiveMenu(Button activeButton)
    {
        Button[] allButtons =
        {
            btnMenuDashboard, btnMenuPelanggan, btnMenuLayanan, btnMenuPesanan,
            btnMenuPembayaran, btnMenuProses, btnMenuLaporan, btnMenuProfil
        };

        foreach (var btn in allButtons)
        {
            bool isActive = btn == activeButton;
            btn.BackColor = isActive ? Color.FromArgb(234, 247, 240) : Color.White;
            btn.ForeColor = isActive ? Color.FromArgb(19, 132, 87) : Color.FromArgb(101, 116, 107);
            btn.Font = new Font("Segoe UI", 9.5F, isActive ? FontStyle.Bold : FontStyle.Regular);
        }
    }

    // ==================== LOGIN / LOGOUT STAF (JWT) ====================

    private async void btnLogin_Click(object? sender, EventArgs e)
    {
        var username = txtUsername.Text.Trim();
        var password = txtPassword.Text;

        if (string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(password))
        {
            MessageBox.Show(
                "Username dan password wajib diisi.",
                "Validasi Login",
                MessageBoxButtons.OK,
                MessageBoxIcon.Warning
            );
            return;
        }

        try
        {
            btnLogin.Enabled = false;
            btnLogin.Text = "Memproses...";

            var payload = new { username, password };
            var response = await _httpClient.PostAsJsonAsync("auth/login", payload, _jsonOptions);

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content
                    .ReadFromJsonAsync<ApiResponse<LoginResponse>>(_jsonOptions);

                if (result?.Data != null && !string.IsNullOrEmpty(result.Data.Token))
                {
                    _token = result.Data.Token;
                    _currentUser = result.Data.Staf;
                    _httpClient.DefaultRequestHeaders.Authorization =
                        new AuthenticationHeaderValue("Bearer", _token);

                    UpdateAuthUI();
                    txtPassword.Clear();

                    if (ucDashboard.Visible)
                    {
                        await ucDashboard.LoadDataAsync();
                    }
                    else if (ucLaporan.Visible)
                    {
                        await ucLaporan.LoadDataAsync();
                    }
                    else if (ucProses.Visible)
                    {
                        await ucProses.LoadDataAsync();
                    }
                    else if (ucPembayaran.Visible)
                    {
                        await ucPembayaran.LoadDataAsync();
                    }
                    else if (pnlPelanggan.Visible)
                    {
                        await LoadPelangganAsync();
                    }
                    else if (pnlPesanan.Visible)
                    {
                        await LoadPesananBundleAsync();
                    }

                    MessageBox.Show(
                        $"Login berhasil! Selamat datang, {_currentUser?.Nama}.",
                        "Login Berhasil",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Information
                    );
                }
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, "Login Gagal", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (HttpRequestException ex)
        {
            MessageBox.Show(
                $"Tidak dapat terhubung ke server API.\nPastikan base_server sudah dijalankan.\n\nDetail: {ex.Message}",
                "Koneksi Gagal",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
        }
        finally
        {
            btnLogin.Enabled = true;
            btnLogin.Text = "Masuk";
        }
    }

    private void btnLogout_Click(object? sender, EventArgs e)
    {
        _token = null;
        _currentUser = null;
        _httpClient.DefaultRequestHeaders.Authorization = null;
        _allPelanggan.Clear();
        dgvPelanggan.DataSource = null;
        ResetPelangganForm();
        lblPelangganCount.Text = "Perlu login";

        _allPesanan.Clear();
        _pesananCustomers.Clear();
        _pesananServices.Clear();
        dgvPesanan.DataSource = null;
        cmbPesPelanggan.Items.Clear();
        cmbPesLayanan.Items.Clear();
        ResetPesananSelection();
        ResetPesananForm();
        lblPesananCount.Text = "Perlu login";

        UpdateAuthUI();
        ucDashboard.ClearData();
        ucLaporan.ClearData();
        ucProses.ClearData();
        ucPembayaran.ClearData();
    }

    private void UpdateAuthUI()
    {
        bool loggedIn = _currentUser != null && !string.IsNullOrEmpty(_token);
        pnlLoggedIn.Visible = loggedIn;
        ucDashboard.SetLoginState(loggedIn, _currentUser?.Nama);
        ucLaporan.SetLoginState(loggedIn);
        ucProses.SetLoginState(loggedIn);
        ucPembayaran.SetLoginState(loggedIn);

        lblUsername.Visible = !loggedIn;
        txtUsername.Visible = !loggedIn;
        lblPassword.Visible = !loggedIn;
        txtPassword.Visible = !loggedIn;
        btnLogin.Visible = !loggedIn;
        lblAuthHint.Visible = !loggedIn;

        if (loggedIn && _currentUser != null)
        {
            lblAuthTitle.Text = "AKUN AKTIF";
            lblLoggedName.Text = _currentUser.Nama;
            lblLoggedRole.Text = _currentUser.Role == "owner" ? "Role: Owner" : "Role: Staf Kasir";
            lblFormHint.Text = _currentUser.Role == "owner"
                ? $"Login sebagai {_currentUser.Nama} (Owner). Anda bisa tambah, ubah, dan hapus layanan."
                : $"Login sebagai {_currentUser.Nama} (Staf). Hanya Owner yang bisa mengubah data layanan.";
            lblPelFormHint.Text =
                $"Login sebagai {_currentUser.Nama} ({_currentUser.Role}). " +
                "Anda bisa menambah, mengubah, dan menghapus pelanggan (yang belum punya pesanan).";
            lblPesFormHint.Text =
                $"Login sebagai {_currentUser.Nama} ({_currentUser.Role}). " +
                "Anda bisa membuat pesanan baru, memperbarui status, dan menghapus pesanan.";
        }
        else
        {
            lblAuthTitle.Text = "LOGIN STAF / OWNER";
            lblFormHint.Text = "Untuk tambah/ubah/hapus layanan, login dulu sebagai Owner di panel kiri bawah.";
            lblPelFormHint.Text = "Silakan login dulu sebagai Staf atau Owner di panel kiri bawah untuk melihat dan mengelola data pelanggan.";
            lblPesFormHint.Text = "Silakan login dulu sebagai Staf atau Owner di panel kiri bawah untuk mengelola dan membuat pesanan.";
        }
    }

    private bool IsStaffLoggedIn()
    {
        return _currentUser != null && !string.IsNullOrEmpty(_token);
    }

    private bool EnsureStaffLoggedIn()
    {
        if (!IsStaffLoggedIn())
        {
            MessageBox.Show(
                "Silakan login terlebih dahulu sebagai Staf atau Owner di panel kiri bawah (contoh: admin / admin123).",
                "Perlu Login",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            txtUsername.Focus();
            return false;
        }

        return true;
    }

    private bool EnsureOwnerLoggedIn()
    {
        if (_currentUser == null || string.IsNullOrEmpty(_token))
        {
            MessageBox.Show(
                "Silakan login terlebih dahulu sebagai Owner di panel kiri bawah (contoh: admin / admin123).",
                "Perlu Login",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            txtUsername.Focus();
            return false;
        }

        if (_currentUser.Role != "owner")
        {
            MessageBox.Show(
                "Hanya akun dengan role Owner yang boleh menambah, mengubah, atau menghapus layanan.",
                "Akses Ditolak",
                MessageBoxButtons.OK,
                MessageBoxIcon.Warning
            );
            return false;
        }

        return true;
    }

    // ==================== 1. READ ALL: GET /api/layanan ====================

    private async void btnRefresh_Click(object? sender, EventArgs e)
    {
        await LoadLayananAsync();
    }

    private async Task LoadLayananAsync()
    {
        try
        {
            btnRefresh.Enabled = false;
            btnRefresh.Text = "Memuat...";

            // Membaca JSON { success: true, message: "...", data: [ ... ] }
            var response = await _httpClient.GetFromJsonAsync<ApiResponse<List<Layanan>>>(
                "layanan",
                _jsonOptions
            );

            var list = response?.Data ?? new List<Layanan>();
            dgvLayanan.DataSource = list;
            lblLayananCount.Text = $"{list.Count} layanan ditemukan";

            lblServerStatus.Text = "API Terhubung (localhost:3000)";
            lblServerStatus.BackColor = Color.FromArgb(233, 247, 239);
            lblServerStatus.ForeColor = Color.FromArgb(22, 132, 91);
        }
        catch (HttpRequestException ex)
        {
            lblServerStatus.Text = "API Belum Terhubung";
            lblServerStatus.BackColor = Color.FromArgb(255, 240, 239);
            lblServerStatus.ForeColor = Color.FromArgb(201, 74, 74);

            MessageBox.Show(
                $"Gagal terhubung ke server REST API.\nPastikan server Express (base_server) sudah dijalankan.\n\nDetail: {ex.Message}",
                "Koneksi Gagal",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
        }
        finally
        {
            btnRefresh.Enabled = true;
            btnRefresh.Text = "Refresh Data";
        }
    }

    // ==================== 2. PREVIEW DETAIL & ISI FORM ====================

    private void dgvLayanan_CellClick(object? sender, DataGridViewCellEventArgs e)
    {
        if (e.RowIndex < 0) return;

        // Catatan: Server yang ada saat ini belum punya endpoint GET /api/layanan/:id,
        // jadi pratinjau diambil dari baris yang dipilih (sesuai data terbaru dari GET /api/layanan).
        if (dgvLayanan.Rows[e.RowIndex].DataBoundItem is Layanan detail)
        {
            _selectedLayananId = detail.Id;

            string perText = detail.PerJumlah > 1 ? $"{detail.PerJumlah} {detail.Satuan}" : detail.Satuan;

            // Perbarui panel pratinjau detail di kanan atas
            lblDetailId.Text = $"ID Layanan: {detail.Id}";
            lblDetailNama.Text = $"Nama: {detail.Nama}";
            lblDetailDeskripsi.Text = string.IsNullOrWhiteSpace(detail.Deskripsi)
                ? "Deskripsi: (Tidak ada deskripsi)"
                : $"Deskripsi: {detail.Deskripsi}";
            lblDetailHarga.Text = $"Tarif: Rp {detail.Harga:N0} / {perText}";
            lblDetailEstimasi.Text = $"Estimasi Pengerjaan: {detail.EstimasiHari} hari";

            // Isi formulir CRUD di kanan bawah untuk edit/hapus
            txtNama.Text = detail.Nama;
            txtDeskripsi.Text = detail.Deskripsi;
            txtHarga.Text = detail.Harga.ToString();
            cmbSatuan.SelectedItem = detail.Satuan;
            txtPerJumlah.Text = detail.PerJumlah.ToString();
            txtEstimasiHari.Text = detail.EstimasiHari.ToString();
        }
    }

    // ==================== 3. CREATE: POST /api/layanan ====================

    private async void btnAdd_Click(object? sender, EventArgs e)
    {
        if (!EnsureOwnerLoggedIn()) return;
        if (!TryBuildPayload(out var payload)) return;

        try
        {
            btnAdd.Enabled = false;
            var response = await _httpClient.PostAsJsonAsync("layanan", payload, _jsonOptions);

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ApiResponse<Layanan>>(_jsonOptions);
                MessageBox.Show(
                    result?.Message ?? "Layanan berhasil ditambahkan.",
                    "Berhasil",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
                ResetForm();
                await LoadLayananAsync();
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, $"Gagal Menambah ({(int)response.StatusCode})", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Terjadi kesalahan jaringan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            btnAdd.Enabled = true;
        }
    }

    // ==================== 4. UPDATE: PUT /api/layanan/:id ====================

    private async void btnUpdate_Click(object? sender, EventArgs e)
    {
        if (!EnsureOwnerLoggedIn()) return;

        if (_selectedLayananId == 0)
        {
            MessageBox.Show(
                "Pilih salah satu layanan pada tabel di sebelah kiri terlebih dahulu.",
                "Pilih Data",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            return;
        }

        if (!TryBuildPayload(out var payload)) return;

        try
        {
            btnUpdate.Enabled = false;
            var response = await _httpClient.PutAsJsonAsync(
                $"layanan/{_selectedLayananId}",
                payload,
                _jsonOptions
            );

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ApiResponse<Layanan>>(_jsonOptions);
                MessageBox.Show(
                    result?.Message ?? "Layanan berhasil diperbarui.",
                    "Berhasil",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
                ResetForm();
                await LoadLayananAsync();
            }
            else if (response.StatusCode == HttpStatusCode.NotFound)
            {
                MessageBox.Show("Data layanan tidak ditemukan di server (404).", "Tidak Ditemukan", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, $"Gagal Memperbarui ({(int)response.StatusCode})", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Terjadi kesalahan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            btnUpdate.Enabled = true;
        }
    }

    // ==================== 5. DELETE: DELETE /api/layanan/:id ====================

    private async void btnDelete_Click(object? sender, EventArgs e)
    {
        if (!EnsureOwnerLoggedIn()) return;

        if (_selectedLayananId == 0)
        {
            MessageBox.Show(
                "Pilih layanan yang ingin dihapus dari tabel di sebelah kiri.",
                "Pilih Data",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            return;
        }

        var confirm = MessageBox.Show(
            $"Apakah Anda yakin ingin menghapus layanan \"{txtNama.Text}\" (ID: {_selectedLayananId})?",
            "Konfirmasi Hapus",
            MessageBoxButtons.YesNo,
            MessageBoxIcon.Question
        );
        if (confirm != DialogResult.Yes) return;

        try
        {
            btnDelete.Enabled = false;
            var response = await _httpClient.DeleteAsync($"layanan/{_selectedLayananId}");

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ApiResponse<object>>(_jsonOptions);
                MessageBox.Show(
                    result?.Message ?? "Layanan berhasil dihapus.",
                    "Terhapus",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
                ResetForm();
                await LoadLayananAsync();
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, $"Gagal Menghapus ({(int)response.StatusCode})", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Terjadi kesalahan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            btnDelete.Enabled = true;
        }
    }

    // ==================== MENU PELANGGAN: READ ALL (GET /api/pelanggan) ====================

    private async void btnRefreshPelanggan_Click(object? sender, EventArgs e)
    {
        if (!EnsureStaffLoggedIn()) return;
        await LoadPelangganAsync();
    }

    private async Task LoadPelangganAsync()
    {
        try
        {
            btnRefreshPelanggan.Enabled = false;
            btnRefreshPelanggan.Text = "Memuat...";

            var response = await _httpClient.GetFromJsonAsync<ApiResponse<List<Pelanggan>>>(
                "pelanggan",
                _jsonOptions
            );

            _allPelanggan = response?.Data ?? new List<Pelanggan>();
            ApplyPelangganFilter();

            lblServerStatus.Text = "API Terhubung (localhost:3000)";
            lblServerStatus.BackColor = Color.FromArgb(233, 247, 239);
            lblServerStatus.ForeColor = Color.FromArgb(22, 132, 91);
        }
        catch (HttpRequestException ex)
        {
            lblServerStatus.Text = "API Belum Terhubung";
            lblServerStatus.BackColor = Color.FromArgb(255, 240, 239);
            lblServerStatus.ForeColor = Color.FromArgb(201, 74, 74);

            MessageBox.Show(
                $"Gagal mengambil data pelanggan.\nPastikan server Express (base_server) berjalan.\n\nDetail: {ex.Message}",
                "Koneksi Gagal",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
        }
        finally
        {
            btnRefreshPelanggan.Enabled = true;
            btnRefreshPelanggan.Text = "Refresh Data";
        }
    }

    private void txtCariPelanggan_TextChanged(object? sender, EventArgs e)
    {
        ApplyPelangganFilter();
    }

    private void ApplyPelangganFilter()
    {
        var query = txtCariPelanggan.Text.Trim();
        var filtered = string.IsNullOrEmpty(query)
            ? _allPelanggan
            : _allPelanggan.Where(p =>
                $"{p.Id} C-{p.Id:D3} {p.Nama} {p.Telepon} {p.Alamat}"
                    .Contains(query, StringComparison.OrdinalIgnoreCase)
            ).ToList();

        dgvPelanggan.DataSource = null;
        dgvPelanggan.DataSource = filtered;
        lblPelangganCount.Text = IsStaffLoggedIn()
            ? $"{filtered.Count} pelanggan"
            : "Perlu login";
    }

    // ==================== MENU PELANGGAN: READ SINGLE (GET /api/pelanggan/:id) ====================

    private async void dgvPelanggan_CellClick(object? sender, DataGridViewCellEventArgs e)
    {
        if (e.RowIndex < 0) return;
        if (!EnsureStaffLoggedIn()) return;

        if (dgvPelanggan.Rows[e.RowIndex].DataBoundItem is Pelanggan rowItem)
        {
            try
            {
                var response = await _httpClient.GetFromJsonAsync<ApiResponse<Pelanggan>>(
                    $"pelanggan/{rowItem.Id}",
                    _jsonOptions
                );

                var detail = response?.Data;
                if (detail != null)
                {
                    _selectedPelangganId = detail.Id;

                    lblPelDetailId.Text = $"ID Pelanggan: C-{detail.Id:D3} (ID: {detail.Id})";
                    lblPelDetailNama.Text = $"Nama: {detail.Nama}";
                    lblPelDetailTelepon.Text = $"Telepon: {detail.Telepon}";
                    lblPelDetailAlamat.Text = $"Alamat: {detail.Alamat}";
                    lblPelDetailPesanan.Text = $"Riwayat Pesanan: {detail.JumlahPesanan} kali";

                    txtPelNama.Text = detail.Nama;
                    txtPelTelepon.Text = detail.Telepon;
                    txtPelAlamat.Text = detail.Alamat;
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Gagal mengambil detail pelanggan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }
    }

    // ==================== MENU PELANGGAN: CREATE (POST /api/pelanggan) ====================

    private async void btnPelAdd_Click(object? sender, EventArgs e)
    {
        if (!EnsureStaffLoggedIn()) return;
        if (!TryBuildPelangganPayload(out var payload)) return;

        try
        {
            btnPelAdd.Enabled = false;
            var response = await _httpClient.PostAsJsonAsync("pelanggan", payload, _jsonOptions);

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ApiResponse<Pelanggan>>(_jsonOptions);
                MessageBox.Show(
                    result?.Message ?? "Pelanggan berhasil ditambahkan.",
                    "Berhasil",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
                ResetPelangganForm();
                await LoadPelangganAsync();
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, $"Gagal Menambah ({(int)response.StatusCode})", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Terjadi kesalahan jaringan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            btnPelAdd.Enabled = true;
        }
    }

    // ==================== MENU PELANGGAN: UPDATE (PUT /api/pelanggan/:id) ====================

    private async void btnPelUpdate_Click(object? sender, EventArgs e)
    {
        if (!EnsureStaffLoggedIn()) return;

        if (_selectedPelangganId == 0)
        {
            MessageBox.Show(
                "Pilih salah satu pelanggan pada tabel di sebelah kiri terlebih dahulu.",
                "Pilih Data",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            return;
        }

        if (!TryBuildPelangganPayload(out var payload)) return;

        try
        {
            btnPelUpdate.Enabled = false;
            var response = await _httpClient.PutAsJsonAsync(
                $"pelanggan/{_selectedPelangganId}",
                payload,
                _jsonOptions
            );

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ApiResponse<Pelanggan>>(_jsonOptions);
                MessageBox.Show(
                    result?.Message ?? "Data pelanggan berhasil diperbarui.",
                    "Berhasil",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
                ResetPelangganForm();
                await LoadPelangganAsync();
            }
            else if (response.StatusCode == HttpStatusCode.NotFound)
            {
                MessageBox.Show("Data pelanggan tidak ditemukan di server (404).", "Tidak Ditemukan", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, $"Gagal Memperbarui ({(int)response.StatusCode})", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Terjadi kesalahan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            btnPelUpdate.Enabled = true;
        }
    }

    // ==================== MENU PELANGGAN: DELETE (DELETE /api/pelanggan/:id) ====================

    private async void btnPelDelete_Click(object? sender, EventArgs e)
    {
        if (!EnsureStaffLoggedIn()) return;

        if (_selectedPelangganId == 0)
        {
            MessageBox.Show(
                "Pilih pelanggan yang ingin dihapus dari tabel di sebelah kiri.",
                "Pilih Data",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            return;
        }

        var confirm = MessageBox.Show(
            $"Apakah Anda yakin ingin menghapus pelanggan \"{txtPelNama.Text}\" (ID: {_selectedPelangganId})?",
            "Konfirmasi Hapus",
            MessageBoxButtons.YesNo,
            MessageBoxIcon.Question
        );
        if (confirm != DialogResult.Yes) return;

        try
        {
            btnPelDelete.Enabled = false;
            var response = await _httpClient.DeleteAsync($"pelanggan/{_selectedPelangganId}");

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ApiResponse<object>>(_jsonOptions);
                MessageBox.Show(
                    result?.Message ?? "Pelanggan berhasil dihapus.",
                    "Terhapus",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
                ResetPelangganForm();
                await LoadPelangganAsync();
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, $"Gagal Menghapus ({(int)response.StatusCode})", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Terjadi kesalahan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            btnPelDelete.Enabled = true;
        }
    }

    private void btnPelClear_Click(object? sender, EventArgs e)
    {
        ResetPelangganForm();
    }

    private void ResetPelangganForm()
    {
        _selectedPelangganId = 0;

        txtPelNama.Clear();
        txtPelTelepon.Clear();
        txtPelAlamat.Clear();

        lblPelDetailId.Text = "ID Pelanggan: -";
        lblPelDetailNama.Text = "Nama: -";
        lblPelDetailTelepon.Text = "Telepon: -";
        lblPelDetailAlamat.Text = "Alamat: -";
        lblPelDetailPesanan.Text = "Riwayat Pesanan: -";

        dgvPelanggan.ClearSelection();
    }

    private bool TryBuildPelangganPayload(out object? payload)
    {
        payload = null;

        var nama = txtPelNama.Text.Trim();
        var telepon = new string(txtPelTelepon.Text.Where(c => char.IsDigit(c) || c == '+').ToArray()).Trim();
        var alamat = txtPelAlamat.Text.Trim();

        if (string.IsNullOrWhiteSpace(nama) || string.IsNullOrWhiteSpace(alamat))
        {
            MessageBox.Show("Nama dan alamat wajib diisi.", "Validasi Input", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            return false;
        }

        if (telepon.Length < 8)
        {
            MessageBox.Show("Nomor telepon minimal 8 digit angka.", "Validasi Input", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            txtPelTelepon.Focus();
            return false;
        }

        payload = new
        {
            nama,
            telepon,
            alamat
        };
        return true;
    }

    // ==================== MENU PESANAN: READ ALL (GET /api/pesanan, /pelanggan, /layanan) ====================

    private async void btnRefreshPesanan_Click(object? sender, EventArgs e)
    {
        if (!EnsureStaffLoggedIn()) return;
        await LoadPesananBundleAsync();
    }

    private async Task LoadPesananBundleAsync()
    {
        try
        {
            btnRefreshPesanan.Enabled = false;
            btnRefreshPesanan.Text = "Memuat...";

            var pesananTask = _httpClient.GetFromJsonAsync<ApiResponse<List<Pesanan>>>("pesanan", _jsonOptions);
            var pelangganTask = _httpClient.GetFromJsonAsync<ApiResponse<List<Pelanggan>>>("pelanggan", _jsonOptions);
            var layananTask = _httpClient.GetFromJsonAsync<ApiResponse<List<Layanan>>>("layanan", _jsonOptions);

            await Task.WhenAll(pesananTask, pelangganTask, layananTask);

            _allPesanan = pesananTask.Result?.Data ?? new List<Pesanan>();
            _pesananCustomers = pelangganTask.Result?.Data ?? new List<Pelanggan>();
            _pesananServices = layananTask.Result?.Data ?? new List<Layanan>();

            PopulatePesananFormDropdowns();
            ApplyPesananFilter();
            UpdatePesananEstimasi();

            if (_selectedPesananId != 0)
            {
                var existing = _allPesanan.FirstOrDefault(p => p.Id == _selectedPesananId);
                if (existing != null)
                    ShowPesananDetail(existing);
                else
                    ResetPesananSelection();
            }

            lblServerStatus.Text = "API Terhubung (localhost:3000)";
            lblServerStatus.BackColor = Color.FromArgb(233, 247, 239);
            lblServerStatus.ForeColor = Color.FromArgb(22, 132, 91);
        }
        catch (HttpRequestException ex)
        {
            lblServerStatus.Text = "API Belum Terhubung";
            lblServerStatus.BackColor = Color.FromArgb(255, 240, 239);
            lblServerStatus.ForeColor = Color.FromArgb(201, 74, 74);

            MessageBox.Show(
                $"Gagal memuat data pesanan dari server.\nPastikan server Express (base_server) berjalan.\n\nDetail: {ex.Message}",
                "Koneksi Gagal",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error
            );
        }
        finally
        {
            btnRefreshPesanan.Enabled = true;
            btnRefreshPesanan.Text = "Refresh Data";
        }
    }

    private void PopulatePesananFormDropdowns()
    {
        int prevPelId = (cmbPesPelanggan.SelectedItem as PelangganOption)?.Data.Id ?? 0;
        int prevLayId = (cmbPesLayanan.SelectedItem as LayananOption)?.Data.Id ?? 0;

        cmbPesPelanggan.Items.Clear();
        int pelIdx = 0;
        for (int i = 0; i < _pesananCustomers.Count; i++)
        {
            var p = _pesananCustomers[i];
            cmbPesPelanggan.Items.Add(new PelangganOption(p));
            if (p.Id == prevPelId) pelIdx = i;
        }
        if (cmbPesPelanggan.Items.Count > 0)
            cmbPesPelanggan.SelectedIndex = pelIdx;

        cmbPesLayanan.Items.Clear();
        int layIdx = 0;
        for (int i = 0; i < _pesananServices.Count; i++)
        {
            var s = _pesananServices[i];
            cmbPesLayanan.Items.Add(new LayananOption(s));
            if (s.Id == prevLayId) layIdx = i;
        }
        if (cmbPesLayanan.Items.Count > 0)
            cmbPesLayanan.SelectedIndex = layIdx;
    }

    private void txtCariPesanan_TextChanged(object? sender, EventArgs e)
    {
        ApplyPesananFilter();
    }

    private void cmbFilterStatusPesanan_SelectedIndexChanged(object? sender, EventArgs e)
    {
        ApplyPesananFilter();
    }

    private void ApplyPesananFilter()
    {
        var query = txtCariPesanan.Text.Trim();
        var statusFilter = (cmbFilterStatusPesanan.SelectedItem as StatusOption)?.Value ?? "semua";

        var filtered = _allPesanan.Where(p =>
        {
            bool matchStatus = statusFilter == "semua" || p.StatusCucian == statusFilter;
            if (!matchStatus) return false;
            if (string.IsNullOrEmpty(query)) return true;
            return $"{p.Nota} {p.PelangganNama} {p.LayananNama} {p.Pelanggan?.Telepon}"
                .Contains(query, StringComparison.OrdinalIgnoreCase);
        }).ToList();

        dgvPesanan.DataSource = null;
        dgvPesanan.DataSource = filtered;

        lblPesananCount.Text = IsStaffLoggedIn()
            ? $"{filtered.Count} pesanan"
            : "Perlu login";

        // Pertahankan sorotan baris bila pesanan terpilih masih tampil
        if (_selectedPesananId != 0)
        {
            for (int i = 0; i < dgvPesanan.Rows.Count; i++)
            {
                if (dgvPesanan.Rows[i].DataBoundItem is Pesanan item && item.Id == _selectedPesananId)
                {
                    dgvPesanan.ClearSelection();
                    dgvPesanan.Rows[i].Selected = true;
                    break;
                }
            }
        }
    }

    private void dgvPesanan_CellFormatting(object? sender, DataGridViewCellFormattingEventArgs e)
    {
        if (e.RowIndex < 0) return;
        if (dgvPesanan.Rows[e.RowIndex].DataBoundItem is not Pesanan p) return;

        var colName = dgvPesanan.Columns[e.ColumnIndex].Name;
        if (colName == "colPesBayar")
        {
            e.CellStyle!.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
            e.CellStyle.ForeColor = p.StatusBayar == "lunas"
                ? Color.FromArgb(22, 132, 91)
                : Color.FromArgb(201, 74, 74);
        }
        else if (colName == "colPesStatus")
        {
            e.CellStyle!.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
            e.CellStyle.ForeColor = p.StatusCucian switch
            {
                "selesai" => Color.FromArgb(22, 132, 91),
                "siap_diambil" => Color.FromArgb(13, 148, 136),
                "disetrika" => Color.FromArgb(180, 118, 16),
                "dicuci" => Color.FromArgb(37, 99, 235),
                _ => Color.FromArgb(92, 108, 99)
            };
        }
        else if (colName == "colPesNota")
        {
            e.CellStyle!.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
            e.CellStyle.ForeColor = Color.FromArgb(22, 132, 91);
        }
    }

    // ==================== MENU PESANAN: DETAIL & UPDATE STATUS (PATCH /api/pesanan/:id/status) ====================

    private void dgvPesanan_CellClick(object? sender, DataGridViewCellEventArgs e)
    {
        if (e.RowIndex < 0) return;
        if (dgvPesanan.Rows[e.RowIndex].DataBoundItem is Pesanan order)
        {
            ShowPesananDetail(order);
        }
    }

    private void ShowPesananDetail(Pesanan order)
    {
        _selectedPesananId = order.Id;

        string tgl = PesananHelper.FormatTanggal(order.TanggalMasuk);
        string metode = PesananHelper.LabelMetodeLayanan(order.MetodeLayanan);
        string telp = !string.IsNullOrWhiteSpace(order.Pelanggan?.Telepon)
            ? $" ({order.Pelanggan.Telepon})"
            : string.Empty;

        lblPesDetailNota.Text = $"Nota: {order.Nota}  |  Masuk: {tgl}";
        lblPesDetailPelanggan.Text = $"Pelanggan: {order.PelangganNama}{telp}";
        lblPesDetailLayanan.Text = $"Layanan: {order.LayananNama} ({order.JumlahDisplay})";
        lblPesDetailMetode.Text = $"Metode: {metode}  |  Kasir: {order.Staf?.Nama ?? "-"}";

        var extras = new List<string>();
        if (!string.IsNullOrWhiteSpace(order.AlamatAntar))
            extras.Add($"Alamat: {order.AlamatAntar}");
        if (!string.IsNullOrWhiteSpace(order.JadwalJemput))
            extras.Add($"Jadwal: {order.JadwalJemput}");
        if (order.BiayaAntar > 0)
            extras.Add($"Ongkir: Rp {order.BiayaAntar:N0}");
        if (!string.IsNullOrWhiteSpace(order.Catatan))
            extras.Add($"Catatan: {order.Catatan}");

        lblPesDetailExtra.Text = extras.Count > 0
            ? string.Join(" | ", extras)
            : "Info tambahan: Tidak ada catatan/alamat antar.";

        lblPesDetailTotal.Text = $"Total Tagihan: Rp {order.TotalHarga:N0}";

        SelectStatusOption(cmbPesStatusCucian, order.StatusCucian);
        SelectStatusOption(cmbPesStatusBayar, order.StatusBayar);
    }

    private static void SelectStatusOption(ComboBox cmb, string value)
    {
        for (int i = 0; i < cmb.Items.Count; i++)
        {
            if (cmb.Items[i] is StatusOption opt && opt.Value == value)
            {
                cmb.SelectedIndex = i;
                return;
            }
        }
    }

    private async void btnPesUpdateStatus_Click(object? sender, EventArgs e)
    {
        if (!EnsureStaffLoggedIn()) return;

        if (_selectedPesananId == 0)
        {
            MessageBox.Show(
                "Pilih salah satu pesanan pada tabel di sebelah kiri terlebih dahulu.",
                "Pilih Pesanan",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            return;
        }

        var statusCucian = (cmbPesStatusCucian.SelectedItem as StatusOption)?.Value;
        var statusBayar = (cmbPesStatusBayar.SelectedItem as StatusOption)?.Value;
        if (string.IsNullOrEmpty(statusCucian) || string.IsNullOrEmpty(statusBayar)) return;

        try
        {
            btnPesUpdateStatus.Enabled = false;
            var payload = new { statusCucian, statusBayar };
            var response = await _httpClient.PatchAsJsonAsync(
                $"pesanan/{_selectedPesananId}/status",
                payload,
                _jsonOptions
            );

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ApiResponse<Pesanan>>(_jsonOptions);
                var updated = result?.Data;
                if (updated != null)
                {
                    int idx = _allPesanan.FindIndex(p => p.Id == updated.Id);
                    if (idx >= 0) _allPesanan[idx] = updated;
                    ApplyPesananFilter();
                    ShowPesananDetail(updated);
                }

                MessageBox.Show(
                    result?.Message ?? "Status pesanan berhasil diperbarui.",
                    "Berhasil",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
            }
            else if (response.StatusCode == HttpStatusCode.NotFound)
            {
                MessageBox.Show("Pesanan tidak ditemukan di server (404).", "Tidak Ditemukan", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, $"Gagal Memperbarui ({(int)response.StatusCode})", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Terjadi kesalahan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            btnPesUpdateStatus.Enabled = true;
        }
    }

    // ==================== MENU PESANAN: DELETE (DELETE /api/pesanan/:id) ====================

    private async void btnPesDelete_Click(object? sender, EventArgs e)
    {
        if (!EnsureStaffLoggedIn()) return;

        if (_selectedPesananId == 0)
        {
            MessageBox.Show(
                "Pilih pesanan yang ingin dihapus dari tabel di sebelah kiri.",
                "Pilih Pesanan",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            return;
        }

        var current = _allPesanan.FirstOrDefault(p => p.Id == _selectedPesananId);
        var notaLabel = current?.Nota ?? $"#{_selectedPesananId}";

        var confirm = MessageBox.Show(
            $"Apakah Anda yakin ingin menghapus pesanan {notaLabel} secara permanen?",
            "Konfirmasi Hapus",
            MessageBoxButtons.YesNo,
            MessageBoxIcon.Question
        );
        if (confirm != DialogResult.Yes) return;

        try
        {
            btnPesDelete.Enabled = false;
            var response = await _httpClient.DeleteAsync($"pesanan/{_selectedPesananId}");

            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ApiResponse<object>>(_jsonOptions);
                _allPesanan.RemoveAll(p => p.Id == _selectedPesananId);
                ResetPesananSelection();
                ApplyPesananFilter();
                MessageBox.Show(
                    result?.Message ?? "Pesanan berhasil dihapus.",
                    "Terhapus",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, $"Gagal Menghapus ({(int)response.StatusCode})", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Terjadi kesalahan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            btnPesDelete.Enabled = true;
        }
    }

    // ==================== MENU PESANAN: CREATE (POST /api/pesanan) ====================

    private void cmbPesLayanan_SelectedIndexChanged(object? sender, EventArgs e)
    {
        UpdatePesananEstimasi();
    }

    private void txtPesJumlah_TextChanged(object? sender, EventArgs e)
    {
        UpdatePesananEstimasi();
    }

    private void UpdatePesananEstimasi()
    {
        var layanan = (cmbPesLayanan.SelectedItem as LayananOption)?.Data;
        lblPesJumlah.Text = layanan != null ? $"Jumlah ({layanan.Satuan})" : "Jumlah";

        if (layanan == null || !TryParseJumlah(txtPesJumlah.Text, out double qty) || qty <= 0)
        {
            lblPesEstimasiVal.Text = "Rp 0";
            return;
        }

        int per = layanan.PerJumlah > 0 ? layanan.PerJumlah : 1;
        int estimasi = (int)Math.Round((layanan.Harga * qty) / per);
        lblPesEstimasiVal.Text = $"Rp {estimasi:N0}";
    }

    private static bool TryParseJumlah(string raw, out double jumlah)
    {
        var normalized = raw.Trim().Replace(',', '.');
        return double.TryParse(
            normalized,
            NumberStyles.AllowDecimalPoint,
            CultureInfo.InvariantCulture,
            out jumlah
        );
    }

    private async void btnPesCreate_Click(object? sender, EventArgs e)
    {
        if (!EnsureStaffLoggedIn()) return;

        var pel = (cmbPesPelanggan.SelectedItem as PelangganOption)?.Data;
        var layanan = (cmbPesLayanan.SelectedItem as LayananOption)?.Data;
        if (pel == null || layanan == null)
        {
            MessageBox.Show(
                "Pastikan minimal ada 1 pelanggan dan 1 jenis layanan sebelum membuat pesanan.",
                "Data Belum Lengkap",
                MessageBoxButtons.OK,
                MessageBoxIcon.Warning
            );
            return;
        }

        if (!TryParseJumlah(txtPesJumlah.Text, out double jumlah) || jumlah <= 0)
        {
            MessageBox.Show(
                "Masukkan berat/jumlah cucian lebih dari 0.",
                "Validasi Input",
                MessageBoxButtons.OK,
                MessageBoxIcon.Warning
            );
            txtPesJumlah.Focus();
            return;
        }

        if (layanan.Satuan == "pcs" && Math.Abs(jumlah % 1) > 1e-9)
        {
            MessageBox.Show(
                "Untuk layanan satuan pcs, jumlah harus berupa bilangan bulat.",
                "Validasi Input",
                MessageBoxButtons.OK,
                MessageBoxIcon.Warning
            );
            txtPesJumlah.Focus();
            return;
        }

        var statusBayar = (cmbPesBayar.SelectedItem as StatusOption)?.Value ?? "belum";

        try
        {
            btnPesCreate.Enabled = false;
            var payload = new
            {
                pelangganId = pel.Id,
                layananId = layanan.Id,
                jumlah,
                statusCucian = "diterima",
                statusBayar
            };

            var response = await _httpClient.PostAsJsonAsync("pesanan", payload, _jsonOptions);
            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ApiResponse<Pesanan>>(_jsonOptions);
                var created = result?.Data;
                if (created != null)
                {
                    _allPesanan.Insert(0, created);
                    ApplyPesananFilter();
                    ShowPesananDetail(created);
                }

                ResetPesananForm();
                MessageBox.Show(
                    created != null
                        ? $"Pesanan {created.Nota} berhasil disimpan ke database."
                        : result?.Message ?? "Pesanan berhasil disimpan.",
                    "Berhasil",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information
                );
            }
            else
            {
                var message = await ReadErrorMessageAsync(response);
                MessageBox.Show(message, $"Gagal Membuat Pesanan ({(int)response.StatusCode})", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Terjadi kesalahan jaringan: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
        finally
        {
            btnPesCreate.Enabled = true;
        }
    }

    private void btnPesReset_Click(object? sender, EventArgs e)
    {
        ResetPesananForm();
    }

    private void ResetPesananSelection()
    {
        _selectedPesananId = 0;

        lblPesDetailNota.Text = "Nota: -  |  Tanggal: -";
        lblPesDetailPelanggan.Text = "Pelanggan: -";
        lblPesDetailLayanan.Text = "Layanan: -";
        lblPesDetailMetode.Text = "Metode: -  |  Kasir: -";
        lblPesDetailExtra.Text = "Info tambahan: -";
        lblPesDetailTotal.Text = "Total Tagihan: -";

        if (cmbPesStatusCucian.Items.Count > 0) cmbPesStatusCucian.SelectedIndex = 0;
        if (cmbPesStatusBayar.Items.Count > 0) cmbPesStatusBayar.SelectedIndex = 0;

        dgvPesanan.ClearSelection();
    }

    private void ResetPesananForm()
    {
        if (cmbPesPelanggan.Items.Count > 0) cmbPesPelanggan.SelectedIndex = 0;
        if (cmbPesLayanan.Items.Count > 0) cmbPesLayanan.SelectedIndex = 0;
        txtPesJumlah.Text = "1";
        if (cmbPesBayar.Items.Count > 0) cmbPesBayar.SelectedIndex = 0;
        UpdatePesananEstimasi();
    }

    // ==================== HELPER ====================

    private void btnClear_Click(object? sender, EventArgs e)
    {
        ResetForm();
    }

    private void ResetForm()
    {
        _selectedLayananId = 0;

        txtNama.Clear();
        txtDeskripsi.Clear();
        txtHarga.Clear();
        if (cmbSatuan.Items.Count > 0) cmbSatuan.SelectedIndex = 0;
        txtPerJumlah.Text = "1";
        txtEstimasiHari.Text = "1";

        lblDetailId.Text = "ID Layanan: -";
        lblDetailNama.Text = "Nama: -";
        lblDetailDeskripsi.Text = "Deskripsi: -";
        lblDetailHarga.Text = "Tarif: -";
        lblDetailEstimasi.Text = "Estimasi: -";

        dgvLayanan.ClearSelection();
    }

    private bool TryBuildPayload(out object? payload)
    {
        payload = null;

        var nama = txtNama.Text.Trim();
        var deskripsi = txtDeskripsi.Text.Trim();
        var satuan = cmbSatuan.SelectedItem?.ToString() ?? "kg";

        if (string.IsNullOrWhiteSpace(nama))
        {
            MessageBox.Show("Nama layanan wajib diisi.", "Validasi Input", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            txtNama.Focus();
            return false;
        }

        if (!int.TryParse(txtHarga.Text.Trim(), out int harga) || harga <= 0)
        {
            MessageBox.Show("Harga harus berupa angka lebih dari 0.", "Validasi Input", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            txtHarga.Focus();
            return false;
        }

        if (!int.TryParse(txtPerJumlah.Text.Trim(), out int perJumlah) || perJumlah < 1)
        {
            MessageBox.Show("Per Jumlah Satuan harus berupa angka minimal 1.", "Validasi Input", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            txtPerJumlah.Focus();
            return false;
        }

        if (!int.TryParse(txtEstimasiHari.Text.Trim(), out int estimasiHari) || estimasiHari < 1)
        {
            MessageBox.Show("Estimasi hari harus berupa angka minimal 1.", "Validasi Input", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            txtEstimasiHari.Focus();
            return false;
        }

        payload = new
        {
            nama,
            deskripsi,
            harga,
            satuan,
            perJumlah,
            estimasiHari
        };
        return true;
    }

    private static async Task<string> ReadErrorMessageAsync(HttpResponseMessage response)
    {
        try
        {
            var err = await response.Content.ReadFromJsonAsync<ApiResponse<object>>(_jsonOptions);
            if (!string.IsNullOrWhiteSpace(err?.Message))
                return err.Message;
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
