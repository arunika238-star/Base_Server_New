namespace CeriaLaundry.Desktop;

partial class MainForm
{
    private System.ComponentModel.IContainer components = null!;

    // Sidebar & navigasi
    private Panel pnlSidebar = null!;
    private Panel pnlSidebarBorder = null!;
    private Label lblBrand = null!;
    private Label lblBrandSub = null!;
    private Label lblNavCaption = null!;
    private Button btnMenuDashboard = null!;
    private Button btnMenuPelanggan = null!;
    private Button btnMenuLayanan = null!;
    private Button btnMenuPesanan = null!;
    private Button btnMenuPembayaran = null!;
    private Button btnMenuProses = null!;
    private Button btnMenuLaporan = null!;
    private Button btnMenuProfil = null!;

    // Panel login staf di bagian bawah sidebar (tanpa popup/jendela kedua)
    private Panel pnlAuth = null!;
    private Panel pnlAuthTopBorder = null!;
    private Label lblAuthTitle = null!;
    private Label lblUsername = null!;
    private TextBox txtUsername = null!;
    private Label lblPassword = null!;
    private TextBox txtPassword = null!;
    private Button btnLogin = null!;
    private Label lblAuthHint = null!;
    private Panel pnlLoggedIn = null!;
    private Label lblLoggedName = null!;
    private Label lblLoggedRole = null!;
    private Button btnLogout = null!;

    // Header atas
    private Panel pnlHeader = null!;
    private Panel pnlHeaderBorder = null!;
    private Label lblPageTitle = null!;
    private Label lblPageSubtitle = null!;
    private Label lblServerStatus = null!;

    // Area konten utama
    private Panel pnlContent = null!;
    private Controls.DashboardControl ucDashboard = null!;
    private Controls.LaporanControl ucLaporan = null!;
    private Controls.ProsesControl ucProses = null!;
    private Controls.PembayaranControl ucPembayaran = null!;

    // Panel menu Layanan (Master-Detail satu layar sesuai modul)
    private Panel pnlLayanan = null!;
    private Panel pnlLayananLeft = null!;
    private Panel pnlToolbar = null!;
    private Button btnRefresh = null!;
    private Label lblLayananCount = null!;
    private DataGridView dgvLayanan = null!;
    private Panel pnlLayananRight = null!;
    private GroupBox grpDetail = null!;
    private Label lblDetailId = null!;
    private Label lblDetailNama = null!;
    private Label lblDetailDeskripsi = null!;
    private Label lblDetailHarga = null!;
    private Label lblDetailEstimasi = null!;
    private Panel pnlRightSpacer = null!;
    private GroupBox grpForm = null!;
    private Label lblNama = null!;
    private TextBox txtNama = null!;
    private Label lblDeskripsi = null!;
    private TextBox txtDeskripsi = null!;
    private Label lblHarga = null!;
    private TextBox txtHarga = null!;
    private Label lblSatuan = null!;
    private ComboBox cmbSatuan = null!;
    private Label lblPerJumlah = null!;
    private TextBox txtPerJumlah = null!;
    private Label lblEstimasiHari = null!;
    private TextBox txtEstimasiHari = null!;
    private Button btnAdd = null!;
    private Button btnUpdate = null!;
    private Button btnDelete = null!;
    private Button btnClear = null!;
    private Label lblFormHint = null!;

    // Panel sementara untuk menu lain yang belum dikerjakan
    private Panel pnlPlaceholder = null!;
    private Panel pnlPlaceholderCard = null!;
    private Label lblPlaceholderTitle = null!;
    private Label lblPlaceholderDesc = null!;
    private Button btnBackToLayanan = null!;

    // Panel menu Pelanggan (Master-Detail satu layar sesuai modul)
    private Panel pnlPelanggan = null!;
    private Panel pnlPelangganLeft = null!;
    private Panel pnlPelangganToolbar = null!;
    private Button btnRefreshPelanggan = null!;
    private TextBox txtCariPelanggan = null!;
    private Label lblPelangganCount = null!;
    private DataGridView dgvPelanggan = null!;
    private Panel pnlPelangganRight = null!;
    private GroupBox grpPelangganDetail = null!;
    private Label lblPelDetailId = null!;
    private Label lblPelDetailNama = null!;
    private Label lblPelDetailTelepon = null!;
    private Label lblPelDetailAlamat = null!;
    private Label lblPelDetailPesanan = null!;
    private Panel pnlPelRightSpacer = null!;
    private GroupBox grpPelangganForm = null!;
    private Label lblPelNama = null!;
    private TextBox txtPelNama = null!;
    private Label lblPelTelepon = null!;
    private TextBox txtPelTelepon = null!;
    private Label lblPelAlamat = null!;
    private TextBox txtPelAlamat = null!;
    private Button btnPelAdd = null!;
    private Button btnPelUpdate = null!;
    private Button btnPelDelete = null!;
    private Button btnPelClear = null!;
    private Label lblPelFormHint = null!;

    // Panel menu Pesanan (Master-Detail + Buat Pesanan satu layar)
    private Panel pnlPesanan = null!;
    private Panel pnlPesananLeft = null!;
    private Panel pnlPesananToolbar = null!;
    private Button btnRefreshPesanan = null!;
    private ComboBox cmbFilterStatusPesanan = null!;
    private Label lblPesananCount = null!;
    private TextBox txtCariPesanan = null!;
    private DataGridView dgvPesanan = null!;
    private Panel pnlPesananRight = null!;
    private GroupBox grpPesananDetail = null!;
    private Label lblPesDetailNota = null!;
    private Label lblPesDetailPelanggan = null!;
    private Label lblPesDetailLayanan = null!;
    private Label lblPesDetailMetode = null!;
    private Label lblPesDetailExtra = null!;
    private Label lblPesDetailTotal = null!;
    private Label lblPesStatusCucian = null!;
    private ComboBox cmbPesStatusCucian = null!;
    private Label lblPesStatusBayar = null!;
    private ComboBox cmbPesStatusBayar = null!;
    private Button btnPesUpdateStatus = null!;
    private Button btnPesDelete = null!;
    private Label lblPesDetailHint = null!;
    private Panel pnlPesRightSpacer = null!;
    private GroupBox grpPesananForm = null!;
    private Label lblPesPelanggan = null!;
    private ComboBox cmbPesPelanggan = null!;
    private Label lblPesLayanan = null!;
    private ComboBox cmbPesLayanan = null!;
    private Label lblPesJumlah = null!;
    private TextBox txtPesJumlah = null!;
    private Label lblPesBayar = null!;
    private ComboBox cmbPesBayar = null!;
    private Panel pnlPesEstimasi = null!;
    private Label lblPesEstimasiTitle = null!;
    private Label lblPesEstimasiVal = null!;
    private Button btnPesCreate = null!;
    private Button btnPesReset = null!;
    private Label lblPesFormHint = null!;

    protected override void Dispose(bool disposing)
    {
        if (disposing && components != null)
        {
            components.Dispose();
        }
        base.Dispose(disposing);
    }

    private void InitializeComponent()
    {
        pnlSidebar = new Panel();
        pnlSidebarBorder = new Panel();
        lblBrand = new Label();
        lblBrandSub = new Label();
        lblNavCaption = new Label();
        btnMenuDashboard = new Button();
        btnMenuPelanggan = new Button();
        btnMenuLayanan = new Button();
        btnMenuPesanan = new Button();
        btnMenuPembayaran = new Button();
        btnMenuProses = new Button();
        btnMenuLaporan = new Button();
        btnMenuProfil = new Button();
        pnlAuth = new Panel();
        pnlAuthTopBorder = new Panel();
        lblAuthTitle = new Label();
        lblUsername = new Label();
        txtUsername = new TextBox();
        lblPassword = new Label();
        txtPassword = new TextBox();
        btnLogin = new Button();
        lblAuthHint = new Label();
        pnlLoggedIn = new Panel();
        lblLoggedName = new Label();
        lblLoggedRole = new Label();
        btnLogout = new Button();
        pnlHeader = new Panel();
        pnlHeaderBorder = new Panel();
        lblPageTitle = new Label();
        lblPageSubtitle = new Label();
        lblServerStatus = new Label();
        pnlContent = new Panel();
        ucDashboard = new Controls.DashboardControl();
        ucLaporan = new Controls.LaporanControl();
        ucProses = new Controls.ProsesControl();
        ucPembayaran = new Controls.PembayaranControl();
        pnlLayanan = new Panel();
        pnlLayananLeft = new Panel();
        pnlToolbar = new Panel();
        btnRefresh = new Button();
        lblLayananCount = new Label();
        dgvLayanan = new DataGridView();
        pnlLayananRight = new Panel();
        grpDetail = new GroupBox();
        lblDetailId = new Label();
        lblDetailNama = new Label();
        lblDetailDeskripsi = new Label();
        lblDetailHarga = new Label();
        lblDetailEstimasi = new Label();
        pnlRightSpacer = new Panel();
        grpForm = new GroupBox();
        lblNama = new Label();
        txtNama = new TextBox();
        lblDeskripsi = new Label();
        txtDeskripsi = new TextBox();
        lblHarga = new Label();
        txtHarga = new TextBox();
        lblSatuan = new Label();
        cmbSatuan = new ComboBox();
        lblPerJumlah = new Label();
        txtPerJumlah = new TextBox();
        lblEstimasiHari = new Label();
        txtEstimasiHari = new TextBox();
        btnAdd = new Button();
        btnUpdate = new Button();
        btnDelete = new Button();
        btnClear = new Button();
        lblFormHint = new Label();
        pnlPlaceholder = new Panel();
        pnlPlaceholderCard = new Panel();
        lblPlaceholderTitle = new Label();
        lblPlaceholderDesc = new Label();
        btnBackToLayanan = new Button();
        pnlPelanggan = new Panel();
        pnlPelangganLeft = new Panel();
        pnlPelangganToolbar = new Panel();
        btnRefreshPelanggan = new Button();
        txtCariPelanggan = new TextBox();
        lblPelangganCount = new Label();
        dgvPelanggan = new DataGridView();
        pnlPelangganRight = new Panel();
        grpPelangganDetail = new GroupBox();
        lblPelDetailId = new Label();
        lblPelDetailNama = new Label();
        lblPelDetailTelepon = new Label();
        lblPelDetailAlamat = new Label();
        lblPelDetailPesanan = new Label();
        pnlPelRightSpacer = new Panel();
        grpPelangganForm = new GroupBox();
        lblPelNama = new Label();
        txtPelNama = new TextBox();
        lblPelTelepon = new Label();
        txtPelTelepon = new TextBox();
        lblPelAlamat = new Label();
        txtPelAlamat = new TextBox();
        btnPelAdd = new Button();
        btnPelUpdate = new Button();
        btnPelDelete = new Button();
        btnPelClear = new Button();
        lblPelFormHint = new Label();
        pnlPesanan = new Panel();
        pnlPesananLeft = new Panel();
        pnlPesananToolbar = new Panel();
        btnRefreshPesanan = new Button();
        cmbFilterStatusPesanan = new ComboBox();
        lblPesananCount = new Label();
        txtCariPesanan = new TextBox();
        dgvPesanan = new DataGridView();
        pnlPesananRight = new Panel();
        grpPesananDetail = new GroupBox();
        lblPesDetailNota = new Label();
        lblPesDetailPelanggan = new Label();
        lblPesDetailLayanan = new Label();
        lblPesDetailMetode = new Label();
        lblPesDetailExtra = new Label();
        lblPesDetailTotal = new Label();
        lblPesStatusCucian = new Label();
        cmbPesStatusCucian = new ComboBox();
        lblPesStatusBayar = new Label();
        cmbPesStatusBayar = new ComboBox();
        btnPesUpdateStatus = new Button();
        btnPesDelete = new Button();
        lblPesDetailHint = new Label();
        pnlPesRightSpacer = new Panel();
        grpPesananForm = new GroupBox();
        lblPesPelanggan = new Label();
        cmbPesPelanggan = new ComboBox();
        lblPesLayanan = new Label();
        cmbPesLayanan = new ComboBox();
        lblPesJumlah = new Label();
        txtPesJumlah = new TextBox();
        lblPesBayar = new Label();
        cmbPesBayar = new ComboBox();
        pnlPesEstimasi = new Panel();
        lblPesEstimasiTitle = new Label();
        lblPesEstimasiVal = new Label();
        btnPesCreate = new Button();
        btnPesReset = new Button();
        lblPesFormHint = new Label();

        pnlSidebar.SuspendLayout();
        pnlAuth.SuspendLayout();
        pnlLoggedIn.SuspendLayout();
        pnlHeader.SuspendLayout();
        pnlContent.SuspendLayout();
        pnlLayanan.SuspendLayout();
        pnlLayananLeft.SuspendLayout();
        pnlToolbar.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)dgvLayanan).BeginInit();
        pnlLayananRight.SuspendLayout();
        grpDetail.SuspendLayout();
        grpForm.SuspendLayout();
        pnlPlaceholder.SuspendLayout();
        pnlPlaceholderCard.SuspendLayout();
        pnlPelanggan.SuspendLayout();
        pnlPelangganLeft.SuspendLayout();
        pnlPelangganToolbar.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)dgvPelanggan).BeginInit();
        pnlPelangganRight.SuspendLayout();
        grpPelangganDetail.SuspendLayout();
        grpPelangganForm.SuspendLayout();
        pnlPesanan.SuspendLayout();
        pnlPesananLeft.SuspendLayout();
        pnlPesananToolbar.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)dgvPesanan).BeginInit();
        pnlPesananRight.SuspendLayout();
        grpPesananDetail.SuspendLayout();
        grpPesananForm.SuspendLayout();
        pnlPesEstimasi.SuspendLayout();
        SuspendLayout();

        //
        // pnlSidebarBorder
        //
        pnlSidebarBorder.BackColor = Color.FromArgb(228, 236, 231);
        pnlSidebarBorder.Dock = DockStyle.Right;
        pnlSidebarBorder.Location = new Point(234, 0);
        pnlSidebarBorder.Name = "pnlSidebarBorder";
        pnlSidebarBorder.Size = new Size(1, 680);
        pnlSidebarBorder.TabIndex = 0;

        //
        // lblBrand
        //
        lblBrand.AutoSize = true;
        lblBrand.Font = new Font("Segoe UI", 14.5F, FontStyle.Bold);
        lblBrand.ForeColor = Color.FromArgb(22, 132, 91);
        lblBrand.Location = new Point(18, 18);
        lblBrand.Name = "lblBrand";
        lblBrand.Size = new Size(146, 28);
        lblBrand.Text = "Laundry Ceria.";

        //
        // lblBrandSub
        //
        lblBrandSub.AutoSize = true;
        lblBrandSub.Font = new Font("Segoe UI", 7.5F, FontStyle.Bold);
        lblBrandSub.ForeColor = Color.FromArgb(148, 163, 155);
        lblBrandSub.Location = new Point(20, 48);
        lblBrandSub.Name = "lblBrandSub";
        lblBrandSub.Size = new Size(92, 12);
        lblBrandSub.Text = "DESKTOP ADMIN";

        //
        // lblNavCaption
        //
        lblNavCaption.AutoSize = true;
        lblNavCaption.Font = new Font("Segoe UI", 7.5F, FontStyle.Bold);
        lblNavCaption.ForeColor = Color.FromArgb(160, 173, 166);
        lblNavCaption.Location = new Point(20, 78);
        lblNavCaption.Name = "lblNavCaption";
        lblNavCaption.Size = new Size(78, 12);
        lblNavCaption.Text = "MENU UTAMA";

        //
        // Sidebar Menu Buttons
        //
        SetupMenuButton(btnMenuDashboard, "btnMenuDashboard", "Dashboard", 100, 1);
        SetupMenuButton(btnMenuPelanggan, "btnMenuPelanggan", "Pelanggan", 135, 2);
        SetupMenuButton(btnMenuLayanan, "btnMenuLayanan", "Layanan", 170, 3);
        SetupMenuButton(btnMenuPesanan, "btnMenuPesanan", "Pesanan", 205, 4);
        SetupMenuButton(btnMenuPembayaran, "btnMenuPembayaran", "Pembayaran", 240, 5);
        SetupMenuButton(btnMenuProses, "btnMenuProses", "Proses Laundry", 275, 6);
        SetupMenuButton(btnMenuLaporan, "btnMenuLaporan", "Laporan", 310, 7);
        SetupMenuButton(btnMenuProfil, "btnMenuProfil", "Profil", 345, 8);

        //
        // pnlAuthTopBorder
        //
        pnlAuthTopBorder.BackColor = Color.FromArgb(228, 236, 231);
        pnlAuthTopBorder.Dock = DockStyle.Top;
        pnlAuthTopBorder.Location = new Point(0, 0);
        pnlAuthTopBorder.Name = "pnlAuthTopBorder";
        pnlAuthTopBorder.Size = new Size(234, 1);

        //
        // lblAuthTitle
        //
        lblAuthTitle.AutoSize = true;
        lblAuthTitle.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        lblAuthTitle.ForeColor = Color.FromArgb(48, 70, 58);
        lblAuthTitle.Location = new Point(16, 12);
        lblAuthTitle.Name = "lblAuthTitle";
        lblAuthTitle.Text = "LOGIN STAF / OWNER";

        //
        // lblUsername & txtUsername
        //
        lblUsername.AutoSize = true;
        lblUsername.Font = new Font("Segoe UI", 8F);
        lblUsername.ForeColor = Color.FromArgb(101, 116, 107);
        lblUsername.Location = new Point(16, 36);
        lblUsername.Name = "lblUsername";
        lblUsername.Text = "Username";

        txtUsername.Font = new Font("Segoe UI", 9F);
        txtUsername.Location = new Point(16, 54);
        txtUsername.Name = "txtUsername";
        txtUsername.PlaceholderText = "admin";
        txtUsername.Size = new Size(200, 23);
        txtUsername.TabIndex = 10;

        //
        // lblPassword & txtPassword
        //
        lblPassword.AutoSize = true;
        lblPassword.Font = new Font("Segoe UI", 8F);
        lblPassword.ForeColor = Color.FromArgb(101, 116, 107);
        lblPassword.Location = new Point(16, 84);
        lblPassword.Name = "lblPassword";
        lblPassword.Text = "Password";

        txtPassword.Font = new Font("Segoe UI", 9F);
        txtPassword.Location = new Point(16, 102);
        txtPassword.Name = "txtPassword";
        txtPassword.PlaceholderText = "admin123";
        txtPassword.Size = new Size(200, 23);
        txtPassword.TabIndex = 11;
        txtPassword.UseSystemPasswordChar = true;

        //
        // btnLogin
        //
        btnLogin.BackColor = Color.FromArgb(22, 132, 91);
        btnLogin.Cursor = Cursors.Hand;
        btnLogin.FlatAppearance.BorderSize = 0;
        btnLogin.FlatStyle = FlatStyle.Flat;
        btnLogin.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnLogin.ForeColor = Color.White;
        btnLogin.Location = new Point(16, 134);
        btnLogin.Name = "btnLogin";
        btnLogin.Size = new Size(200, 32);
        btnLogin.TabIndex = 12;
        btnLogin.Text = "Masuk";
        btnLogin.UseVisualStyleBackColor = false;
        btnLogin.Click += btnLogin_Click;

        //
        // lblAuthHint
        //
        lblAuthHint.Font = new Font("Segoe UI", 7.5F);
        lblAuthHint.ForeColor = Color.FromArgb(138, 152, 144);
        lblAuthHint.Location = new Point(16, 171);
        lblAuthHint.Name = "lblAuthHint";
        lblAuthHint.Size = new Size(200, 18);
        lblAuthHint.Text = "Default: admin / admin123";
        lblAuthHint.TextAlign = ContentAlignment.MiddleCenter;

        //
        // pnlLoggedIn
        //
        pnlLoggedIn.BackColor = Color.FromArgb(240, 248, 243);
        pnlLoggedIn.Controls.Add(lblLoggedName);
        pnlLoggedIn.Controls.Add(lblLoggedRole);
        pnlLoggedIn.Controls.Add(btnLogout);
        pnlLoggedIn.Location = new Point(14, 38);
        pnlLoggedIn.Name = "pnlLoggedIn";
        pnlLoggedIn.Size = new Size(204, 132);
        pnlLoggedIn.Visible = false;

        lblLoggedName.AutoSize = false;
        lblLoggedName.Font = new Font("Segoe UI", 10F, FontStyle.Bold);
        lblLoggedName.ForeColor = Color.FromArgb(36, 57, 46);
        lblLoggedName.Location = new Point(12, 18);
        lblLoggedName.Name = "lblLoggedName";
        lblLoggedName.Size = new Size(180, 24);
        lblLoggedName.Text = "-";

        lblLoggedRole.AutoSize = false;
        lblLoggedRole.Font = new Font("Segoe UI", 8.5F);
        lblLoggedRole.ForeColor = Color.FromArgb(22, 132, 91);
        lblLoggedRole.Location = new Point(12, 44);
        lblLoggedRole.Name = "lblLoggedRole";
        lblLoggedRole.Size = new Size(180, 22);
        lblLoggedRole.Text = "Role: -";

        btnLogout.BackColor = Color.White;
        btnLogout.Cursor = Cursors.Hand;
        btnLogout.FlatAppearance.BorderColor = Color.FromArgb(215, 228, 220);
        btnLogout.FlatStyle = FlatStyle.Flat;
        btnLogout.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnLogout.ForeColor = Color.FromArgb(190, 68, 68);
        btnLogout.Location = new Point(12, 82);
        btnLogout.Name = "btnLogout";
        btnLogout.Size = new Size(180, 32);
        btnLogout.Text = "Keluar Akun";
        btnLogout.UseVisualStyleBackColor = false;
        btnLogout.Click += btnLogout_Click;

        //
        // pnlAuth
        //
        pnlAuth.BackColor = Color.White;
        pnlAuth.Controls.Add(pnlLoggedIn);
        pnlAuth.Controls.Add(lblAuthHint);
        pnlAuth.Controls.Add(btnLogin);
        pnlAuth.Controls.Add(txtPassword);
        pnlAuth.Controls.Add(lblPassword);
        pnlAuth.Controls.Add(txtUsername);
        pnlAuth.Controls.Add(lblUsername);
        pnlAuth.Controls.Add(lblAuthTitle);
        pnlAuth.Controls.Add(pnlAuthTopBorder);
        pnlAuth.Dock = DockStyle.Bottom;
        pnlAuth.Location = new Point(0, 485);
        pnlAuth.Name = "pnlAuth";
        pnlAuth.Size = new Size(234, 195);

        //
        // pnlSidebar
        //
        pnlSidebar.BackColor = Color.White;
        pnlSidebar.Controls.Add(pnlAuth);
        pnlSidebar.Controls.Add(btnMenuProfil);
        pnlSidebar.Controls.Add(btnMenuLaporan);
        pnlSidebar.Controls.Add(btnMenuProses);
        pnlSidebar.Controls.Add(btnMenuPembayaran);
        pnlSidebar.Controls.Add(btnMenuPesanan);
        pnlSidebar.Controls.Add(btnMenuLayanan);
        pnlSidebar.Controls.Add(btnMenuPelanggan);
        pnlSidebar.Controls.Add(btnMenuDashboard);
        pnlSidebar.Controls.Add(lblNavCaption);
        pnlSidebar.Controls.Add(lblBrandSub);
        pnlSidebar.Controls.Add(lblBrand);
        pnlSidebar.Controls.Add(pnlSidebarBorder);
        pnlSidebar.Dock = DockStyle.Left;
        pnlSidebar.Location = new Point(0, 0);
        pnlSidebar.Name = "pnlSidebar";
        pnlSidebar.Size = new Size(235, 680);

        //
        // pnlHeaderBorder
        //
        pnlHeaderBorder.BackColor = Color.FromArgb(228, 236, 231);
        pnlHeaderBorder.Dock = DockStyle.Bottom;
        pnlHeaderBorder.Location = new Point(0, 63);
        pnlHeaderBorder.Name = "pnlHeaderBorder";
        pnlHeaderBorder.Size = new Size(945, 1);

        //
        // lblPageTitle
        //
        lblPageTitle.AutoSize = true;
        lblPageTitle.Font = new Font("Segoe UI", 14F, FontStyle.Bold);
        lblPageTitle.ForeColor = Color.FromArgb(36, 57, 46);
        lblPageTitle.Location = new Point(18, 10);
        lblPageTitle.Name = "lblPageTitle";
        lblPageTitle.Text = "Jenis Layanan";

        //
        // lblPageSubtitle
        //
        lblPageSubtitle.AutoSize = true;
        lblPageSubtitle.Font = new Font("Segoe UI", 8.5F);
        lblPageSubtitle.ForeColor = Color.FromArgb(128, 143, 134);
        lblPageSubtitle.Location = new Point(20, 38);
        lblPageSubtitle.Name = "lblPageSubtitle";
        lblPageSubtitle.Text = "Kelola daftar layanan, harga, satuan, dan estimasi hari dari server REST API.";

        //
        // lblServerStatus
        //
        lblServerStatus.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        lblServerStatus.AutoSize = false;
        lblServerStatus.BackColor = Color.FromArgb(233, 247, 239);
        lblServerStatus.Font = new Font("Segoe UI", 8F, FontStyle.Bold);
        lblServerStatus.ForeColor = Color.FromArgb(22, 132, 91);
        lblServerStatus.Location = new Point(718, 18);
        lblServerStatus.Name = "lblServerStatus";
        lblServerStatus.Size = new Size(208, 28);
        lblServerStatus.Text = "API: localhost:3000";
        lblServerStatus.TextAlign = ContentAlignment.MiddleCenter;

        //
        // pnlHeader
        //
        pnlHeader.BackColor = Color.White;
        pnlHeader.Controls.Add(lblServerStatus);
        pnlHeader.Controls.Add(lblPageSubtitle);
        pnlHeader.Controls.Add(lblPageTitle);
        pnlHeader.Controls.Add(pnlHeaderBorder);
        pnlHeader.Dock = DockStyle.Top;
        pnlHeader.Location = new Point(235, 0);
        pnlHeader.Name = "pnlHeader";
        pnlHeader.Size = new Size(945, 64);

        //
        // pnlToolbar
        //
        btnRefresh.BackColor = Color.FromArgb(22, 132, 91);
        btnRefresh.Cursor = Cursors.Hand;
        btnRefresh.FlatAppearance.BorderSize = 0;
        btnRefresh.FlatStyle = FlatStyle.Flat;
        btnRefresh.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnRefresh.ForeColor = Color.White;
        btnRefresh.Location = new Point(0, 2);
        btnRefresh.Name = "btnRefresh";
        btnRefresh.Size = new Size(128, 32);
        btnRefresh.Text = "Refresh Data";
        btnRefresh.UseVisualStyleBackColor = false;
        btnRefresh.Click += btnRefresh_Click;

        lblLayananCount.AutoSize = true;
        lblLayananCount.Font = new Font("Segoe UI", 9F);
        lblLayananCount.ForeColor = Color.FromArgb(101, 116, 107);
        lblLayananCount.Location = new Point(140, 10);
        lblLayananCount.Name = "lblLayananCount";
        lblLayananCount.Text = "0 layanan";

        pnlToolbar.Controls.Add(lblLayananCount);
        pnlToolbar.Controls.Add(btnRefresh);
        pnlToolbar.Dock = DockStyle.Top;
        pnlToolbar.Location = new Point(0, 0);
        pnlToolbar.Name = "pnlToolbar";
        pnlToolbar.Size = new Size(534, 42);

        //
        // dgvLayanan
        //
        dgvLayanan.AllowUserToAddRows = false;
        dgvLayanan.AllowUserToDeleteRows = false;
        dgvLayanan.AllowUserToResizeRows = false;
        dgvLayanan.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill;
        dgvLayanan.BackgroundColor = Color.White;
        dgvLayanan.BorderStyle = BorderStyle.FixedSingle;
        dgvLayanan.ColumnHeadersHeight = 36;
        dgvLayanan.ColumnHeadersHeightSizeMode = DataGridViewColumnHeadersHeightSizeMode.DisableResizing;
        dgvLayanan.Dock = DockStyle.Fill;
        dgvLayanan.EnableHeadersVisualStyles = false;
        dgvLayanan.GridColor = Color.FromArgb(233, 239, 235);
        dgvLayanan.Location = new Point(0, 42);
        dgvLayanan.MultiSelect = false;
        dgvLayanan.Name = "dgvLayanan";
        dgvLayanan.ReadOnly = true;
        dgvLayanan.RowHeadersVisible = false;
        dgvLayanan.RowTemplate.Height = 32;
        dgvLayanan.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
        dgvLayanan.Size = new Size(534, 542);
        dgvLayanan.CellClick += dgvLayanan_CellClick;

        //
        // pnlLayananLeft
        //
        pnlLayananLeft.Controls.Add(dgvLayanan);
        pnlLayananLeft.Controls.Add(pnlToolbar);
        pnlLayananLeft.Dock = DockStyle.Fill;
        pnlLayananLeft.Location = new Point(0, 0);
        pnlLayananLeft.Name = "pnlLayananLeft";
        pnlLayananLeft.Size = new Size(534, 584);

        //
        // grpDetail (Panel Pratinjau Detail Samping - Kanan Atas)
        //
        grpDetail.BackColor = Color.White;
        grpDetail.Controls.Add(lblDetailEstimasi);
        grpDetail.Controls.Add(lblDetailHarga);
        grpDetail.Controls.Add(lblDetailDeskripsi);
        grpDetail.Controls.Add(lblDetailNama);
        grpDetail.Controls.Add(lblDetailId);
        grpDetail.Dock = DockStyle.Top;
        grpDetail.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        grpDetail.ForeColor = Color.FromArgb(36, 57, 46);
        grpDetail.Location = new Point(14, 0);
        grpDetail.Name = "grpDetail";
        grpDetail.Size = new Size(361, 172);
        grpDetail.Text = "Pratinjau Detail Layanan (Live API)";

        lblDetailId.AutoSize = false;
        lblDetailId.Font = new Font("Segoe UI", 9F);
        lblDetailId.ForeColor = Color.FromArgb(22, 132, 91);
        lblDetailId.Location = new Point(14, 24);
        lblDetailId.Name = "lblDetailId";
        lblDetailId.Size = new Size(332, 20);
        lblDetailId.Text = "ID Layanan: -";

        lblDetailNama.AutoSize = false;
        lblDetailNama.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        lblDetailNama.ForeColor = Color.FromArgb(36, 57, 46);
        lblDetailNama.Location = new Point(14, 46);
        lblDetailNama.Name = "lblDetailNama";
        lblDetailNama.Size = new Size(332, 22);
        lblDetailNama.Text = "Nama: -";

        lblDetailDeskripsi.AutoSize = false;
        lblDetailDeskripsi.Font = new Font("Segoe UI", 8.5F);
        lblDetailDeskripsi.ForeColor = Color.FromArgb(101, 116, 107);
        lblDetailDeskripsi.Location = new Point(14, 70);
        lblDetailDeskripsi.Name = "lblDetailDeskripsi";
        lblDetailDeskripsi.Size = new Size(332, 42);
        lblDetailDeskripsi.Text = "Deskripsi: -";

        lblDetailHarga.AutoSize = false;
        lblDetailHarga.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        lblDetailHarga.ForeColor = Color.FromArgb(22, 132, 91);
        lblDetailHarga.Location = new Point(14, 116);
        lblDetailHarga.Name = "lblDetailHarga";
        lblDetailHarga.Size = new Size(332, 22);
        lblDetailHarga.Text = "Tarif: -";

        lblDetailEstimasi.AutoSize = false;
        lblDetailEstimasi.Font = new Font("Segoe UI", 9F);
        lblDetailEstimasi.ForeColor = Color.FromArgb(80, 96, 87);
        lblDetailEstimasi.Location = new Point(14, 140);
        lblDetailEstimasi.Name = "lblDetailEstimasi";
        lblDetailEstimasi.Size = new Size(332, 22);
        lblDetailEstimasi.Text = "Estimasi: -";

        //
        // pnlRightSpacer
        //
        pnlRightSpacer.Dock = DockStyle.Top;
        pnlRightSpacer.Location = new Point(14, 172);
        pnlRightSpacer.Name = "pnlRightSpacer";
        pnlRightSpacer.Size = new Size(361, 10);

        //
        // grpForm (Formulir Input & Aksi CRUD - Kanan Bawah)
        //
        grpForm.BackColor = Color.White;
        grpForm.Controls.Add(lblFormHint);
        grpForm.Controls.Add(btnClear);
        grpForm.Controls.Add(btnDelete);
        grpForm.Controls.Add(btnUpdate);
        grpForm.Controls.Add(btnAdd);
        grpForm.Controls.Add(txtEstimasiHari);
        grpForm.Controls.Add(lblEstimasiHari);
        grpForm.Controls.Add(txtPerJumlah);
        grpForm.Controls.Add(lblPerJumlah);
        grpForm.Controls.Add(cmbSatuan);
        grpForm.Controls.Add(lblSatuan);
        grpForm.Controls.Add(txtHarga);
        grpForm.Controls.Add(lblHarga);
        grpForm.Controls.Add(txtDeskripsi);
        grpForm.Controls.Add(lblDeskripsi);
        grpForm.Controls.Add(txtNama);
        grpForm.Controls.Add(lblNama);
        grpForm.Dock = DockStyle.Fill;
        grpForm.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        grpForm.ForeColor = Color.FromArgb(36, 57, 46);
        grpForm.Location = new Point(14, 182);
        grpForm.Name = "grpForm";
        grpForm.Size = new Size(361, 402);
        grpForm.Text = "Kelola Data Layanan";

        lblNama.AutoSize = true;
        lblNama.Font = new Font("Segoe UI", 8.5F);
        lblNama.ForeColor = Color.FromArgb(89, 107, 96);
        lblNama.Location = new Point(14, 24);
        lblNama.Text = "Nama Layanan";

        txtNama.Font = new Font("Segoe UI", 9F);
        txtNama.Location = new Point(14, 42);
        txtNama.Name = "txtNama";
        txtNama.PlaceholderText = "Contoh: Cuci Express";
        txtNama.Size = new Size(332, 23);

        lblDeskripsi.AutoSize = true;
        lblDeskripsi.Font = new Font("Segoe UI", 8.5F);
        lblDeskripsi.ForeColor = Color.FromArgb(89, 107, 96);
        lblDeskripsi.Location = new Point(14, 72);
        lblDeskripsi.Text = "Deskripsi";

        txtDeskripsi.Font = new Font("Segoe UI", 9F);
        txtDeskripsi.Location = new Point(14, 90);
        txtDeskripsi.Multiline = true;
        txtDeskripsi.Name = "txtDeskripsi";
        txtDeskripsi.PlaceholderText = "Keterangan singkat layanan";
        txtDeskripsi.Size = new Size(332, 46);

        lblHarga.AutoSize = true;
        lblHarga.Font = new Font("Segoe UI", 8.5F);
        lblHarga.ForeColor = Color.FromArgb(89, 107, 96);
        lblHarga.Location = new Point(14, 144);
        lblHarga.Text = "Harga (Rp)";

        txtHarga.Font = new Font("Segoe UI", 9F);
        txtHarga.Location = new Point(14, 162);
        txtHarga.Name = "txtHarga";
        txtHarga.PlaceholderText = "10000";
        txtHarga.Size = new Size(195, 23);

        lblSatuan.AutoSize = true;
        lblSatuan.Font = new Font("Segoe UI", 8.5F);
        lblSatuan.ForeColor = Color.FromArgb(89, 107, 96);
        lblSatuan.Location = new Point(220, 144);
        lblSatuan.Text = "Satuan";

        cmbSatuan.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbSatuan.Font = new Font("Segoe UI", 9F);
        cmbSatuan.Items.AddRange(new object[] { "kg", "pcs" });
        cmbSatuan.Location = new Point(220, 162);
        cmbSatuan.Name = "cmbSatuan";
        cmbSatuan.Size = new Size(126, 23);

        lblPerJumlah.AutoSize = true;
        lblPerJumlah.Font = new Font("Segoe UI", 8.5F);
        lblPerJumlah.ForeColor = Color.FromArgb(89, 107, 96);
        lblPerJumlah.Location = new Point(14, 194);
        lblPerJumlah.Text = "Per Jumlah Satuan";

        txtPerJumlah.Font = new Font("Segoe UI", 9F);
        txtPerJumlah.Location = new Point(14, 212);
        txtPerJumlah.Name = "txtPerJumlah";
        txtPerJumlah.Size = new Size(158, 23);
        txtPerJumlah.Text = "1";

        lblEstimasiHari.AutoSize = true;
        lblEstimasiHari.Font = new Font("Segoe UI", 8.5F);
        lblEstimasiHari.ForeColor = Color.FromArgb(89, 107, 96);
        lblEstimasiHari.Location = new Point(184, 194);
        lblEstimasiHari.Text = "Estimasi (Hari)";

        txtEstimasiHari.Font = new Font("Segoe UI", 9F);
        txtEstimasiHari.Location = new Point(184, 212);
        txtEstimasiHari.Name = "txtEstimasiHari";
        txtEstimasiHari.Size = new Size(162, 23);
        txtEstimasiHari.Text = "1";

        btnAdd.BackColor = Color.FromArgb(22, 132, 91);
        btnAdd.Cursor = Cursors.Hand;
        btnAdd.FlatAppearance.BorderSize = 0;
        btnAdd.FlatStyle = FlatStyle.Flat;
        btnAdd.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnAdd.ForeColor = Color.White;
        btnAdd.Location = new Point(14, 254);
        btnAdd.Name = "btnAdd";
        btnAdd.Size = new Size(160, 34);
        btnAdd.Text = "Tambah Baru";
        btnAdd.UseVisualStyleBackColor = false;
        btnAdd.Click += btnAdd_Click;

        btnUpdate.BackColor = Color.FromArgb(14, 112, 76);
        btnUpdate.Cursor = Cursors.Hand;
        btnUpdate.FlatAppearance.BorderSize = 0;
        btnUpdate.FlatStyle = FlatStyle.Flat;
        btnUpdate.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnUpdate.ForeColor = Color.White;
        btnUpdate.Location = new Point(186, 254);
        btnUpdate.Name = "btnUpdate";
        btnUpdate.Size = new Size(160, 34);
        btnUpdate.Text = "Simpan Perubahan";
        btnUpdate.UseVisualStyleBackColor = false;
        btnUpdate.Click += btnUpdate_Click;

        btnDelete.BackColor = Color.FromArgb(201, 74, 74);
        btnDelete.Cursor = Cursors.Hand;
        btnDelete.FlatAppearance.BorderSize = 0;
        btnDelete.FlatStyle = FlatStyle.Flat;
        btnDelete.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnDelete.ForeColor = Color.White;
        btnDelete.Location = new Point(14, 296);
        btnDelete.Name = "btnDelete";
        btnDelete.Size = new Size(160, 34);
        btnDelete.Text = "Hapus Layanan";
        btnDelete.UseVisualStyleBackColor = false;
        btnDelete.Click += btnDelete_Click;

        btnClear.BackColor = Color.FromArgb(245, 248, 246);
        btnClear.Cursor = Cursors.Hand;
        btnClear.FlatAppearance.BorderColor = Color.FromArgb(215, 226, 219);
        btnClear.FlatStyle = FlatStyle.Flat;
        btnClear.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnClear.ForeColor = Color.FromArgb(80, 96, 87);
        btnClear.Location = new Point(186, 296);
        btnClear.Name = "btnClear";
        btnClear.Size = new Size(160, 34);
        btnClear.Text = "Reset / Batal";
        btnClear.UseVisualStyleBackColor = false;
        btnClear.Click += btnClear_Click;

        lblFormHint.AutoSize = false;
        lblFormHint.Font = new Font("Segoe UI", 8F);
        lblFormHint.ForeColor = Color.FromArgb(128, 143, 134);
        lblFormHint.Location = new Point(14, 340);
        lblFormHint.Name = "lblFormHint";
        lblFormHint.Size = new Size(332, 42);
        lblFormHint.Text = "Untuk tambah/ubah/hapus layanan, login dulu sebagai Owner di panel kiri bawah.";

        //
        // pnlLayananRight
        //
        pnlLayananRight.Controls.Add(grpForm);
        pnlLayananRight.Controls.Add(pnlRightSpacer);
        pnlLayananRight.Controls.Add(grpDetail);
        pnlLayananRight.Dock = DockStyle.Right;
        pnlLayananRight.Location = new Point(534, 0);
        pnlLayananRight.Name = "pnlLayananRight";
        pnlLayananRight.Padding = new Padding(14, 0, 0, 0);
        pnlLayananRight.Size = new Size(375, 584);

        //
        // pnlLayanan
        //
        pnlLayanan.Controls.Add(pnlLayananLeft);
        pnlLayanan.Controls.Add(pnlLayananRight);
        pnlLayanan.Dock = DockStyle.Fill;
        pnlLayanan.Location = new Point(18, 16);
        pnlLayanan.Name = "pnlLayanan";
        pnlLayanan.Size = new Size(909, 584);

        //
        // pnlPlaceholder (untuk menu lain di tahap berikutnya)
        //
        pnlPlaceholderCard.BackColor = Color.White;
        pnlPlaceholderCard.BorderStyle = BorderStyle.FixedSingle;
        pnlPlaceholderCard.Controls.Add(btnBackToLayanan);
        pnlPlaceholderCard.Controls.Add(lblPlaceholderDesc);
        pnlPlaceholderCard.Controls.Add(lblPlaceholderTitle);
        pnlPlaceholderCard.Location = new Point(24, 24);
        pnlPlaceholderCard.Name = "pnlPlaceholderCard";
        pnlPlaceholderCard.Size = new Size(520, 190);

        lblPlaceholderTitle.AutoSize = true;
        lblPlaceholderTitle.Font = new Font("Segoe UI", 14F, FontStyle.Bold);
        lblPlaceholderTitle.ForeColor = Color.FromArgb(36, 57, 46);
        lblPlaceholderTitle.Location = new Point(24, 26);
        lblPlaceholderTitle.Name = "lblPlaceholderTitle";
        lblPlaceholderTitle.Text = "Menu Segera Hadir";

        lblPlaceholderDesc.AutoSize = false;
        lblPlaceholderDesc.Font = new Font("Segoe UI", 9.5F);
        lblPlaceholderDesc.ForeColor = Color.FromArgb(101, 116, 107);
        lblPlaceholderDesc.Location = new Point(24, 64);
        lblPlaceholderDesc.Name = "lblPlaceholderDesc";
        lblPlaceholderDesc.Size = new Size(468, 56);
        lblPlaceholderDesc.Text = "Menu ini akan kita buat pada tahap berikutnya setelah menu Layanan selesai dicoba.";

        btnBackToLayanan.BackColor = Color.FromArgb(22, 132, 91);
        btnBackToLayanan.Cursor = Cursors.Hand;
        btnBackToLayanan.FlatAppearance.BorderSize = 0;
        btnBackToLayanan.FlatStyle = FlatStyle.Flat;
        btnBackToLayanan.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnBackToLayanan.ForeColor = Color.White;
        btnBackToLayanan.Location = new Point(24, 132);
        btnBackToLayanan.Name = "btnBackToLayanan";
        btnBackToLayanan.Size = new Size(168, 34);
        btnBackToLayanan.Text = "Kembali ke Layanan";
        btnBackToLayanan.UseVisualStyleBackColor = false;
        btnBackToLayanan.Click += btnMenuLayanan_Click;

        pnlPlaceholder.Controls.Add(pnlPlaceholderCard);
        pnlPlaceholder.Dock = DockStyle.Fill;
        pnlPlaceholder.Location = new Point(18, 16);
        pnlPlaceholder.Name = "pnlPlaceholder";
        pnlPlaceholder.Size = new Size(909, 584);
        pnlPlaceholder.Visible = false;

        //
        // pnlPelangganToolbar
        //
        btnRefreshPelanggan.BackColor = Color.FromArgb(22, 132, 91);
        btnRefreshPelanggan.Cursor = Cursors.Hand;
        btnRefreshPelanggan.FlatAppearance.BorderSize = 0;
        btnRefreshPelanggan.FlatStyle = FlatStyle.Flat;
        btnRefreshPelanggan.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnRefreshPelanggan.ForeColor = Color.White;
        btnRefreshPelanggan.Location = new Point(0, 2);
        btnRefreshPelanggan.Name = "btnRefreshPelanggan";
        btnRefreshPelanggan.Size = new Size(118, 32);
        btnRefreshPelanggan.Text = "Refresh Data";
        btnRefreshPelanggan.UseVisualStyleBackColor = false;
        btnRefreshPelanggan.Click += btnRefreshPelanggan_Click;

        txtCariPelanggan.Font = new Font("Segoe UI", 9F);
        txtCariPelanggan.Location = new Point(126, 7);
        txtCariPelanggan.Name = "txtCariPelanggan";
        txtCariPelanggan.PlaceholderText = "Cari nama, telepon, alamat...";
        txtCariPelanggan.Size = new Size(200, 23);
        txtCariPelanggan.TextChanged += txtCariPelanggan_TextChanged;

        lblPelangganCount.AutoSize = true;
        lblPelangganCount.Font = new Font("Segoe UI", 9F);
        lblPelangganCount.ForeColor = Color.FromArgb(101, 116, 107);
        lblPelangganCount.Location = new Point(336, 10);
        lblPelangganCount.Name = "lblPelangganCount";
        lblPelangganCount.Text = "0 pelanggan";

        pnlPelangganToolbar.Controls.Add(lblPelangganCount);
        pnlPelangganToolbar.Controls.Add(txtCariPelanggan);
        pnlPelangganToolbar.Controls.Add(btnRefreshPelanggan);
        pnlPelangganToolbar.Dock = DockStyle.Top;
        pnlPelangganToolbar.Location = new Point(0, 0);
        pnlPelangganToolbar.Name = "pnlPelangganToolbar";
        pnlPelangganToolbar.Size = new Size(534, 42);

        //
        // dgvPelanggan
        //
        dgvPelanggan.AllowUserToAddRows = false;
        dgvPelanggan.AllowUserToDeleteRows = false;
        dgvPelanggan.AllowUserToResizeRows = false;
        dgvPelanggan.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill;
        dgvPelanggan.BackgroundColor = Color.White;
        dgvPelanggan.BorderStyle = BorderStyle.FixedSingle;
        dgvPelanggan.ColumnHeadersHeight = 36;
        dgvPelanggan.ColumnHeadersHeightSizeMode = DataGridViewColumnHeadersHeightSizeMode.DisableResizing;
        dgvPelanggan.Dock = DockStyle.Fill;
        dgvPelanggan.EnableHeadersVisualStyles = false;
        dgvPelanggan.GridColor = Color.FromArgb(233, 239, 235);
        dgvPelanggan.Location = new Point(0, 42);
        dgvPelanggan.MultiSelect = false;
        dgvPelanggan.Name = "dgvPelanggan";
        dgvPelanggan.ReadOnly = true;
        dgvPelanggan.RowHeadersVisible = false;
        dgvPelanggan.RowTemplate.Height = 32;
        dgvPelanggan.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
        dgvPelanggan.Size = new Size(534, 542);
        dgvPelanggan.CellClick += dgvPelanggan_CellClick;

        //
        // pnlPelangganLeft
        //
        pnlPelangganLeft.Controls.Add(dgvPelanggan);
        pnlPelangganLeft.Controls.Add(pnlPelangganToolbar);
        pnlPelangganLeft.Dock = DockStyle.Fill;
        pnlPelangganLeft.Location = new Point(0, 0);
        pnlPelangganLeft.Name = "pnlPelangganLeft";
        pnlPelangganLeft.Size = new Size(534, 584);

        //
        // grpPelangganDetail (Panel Pratinjau Detail Samping - Kanan Atas)
        //
        grpPelangganDetail.BackColor = Color.White;
        grpPelangganDetail.Controls.Add(lblPelDetailPesanan);
        grpPelangganDetail.Controls.Add(lblPelDetailAlamat);
        grpPelangganDetail.Controls.Add(lblPelDetailTelepon);
        grpPelangganDetail.Controls.Add(lblPelDetailNama);
        grpPelangganDetail.Controls.Add(lblPelDetailId);
        grpPelangganDetail.Dock = DockStyle.Top;
        grpPelangganDetail.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        grpPelangganDetail.ForeColor = Color.FromArgb(36, 57, 46);
        grpPelangganDetail.Location = new Point(14, 0);
        grpPelangganDetail.Name = "grpPelangganDetail";
        grpPelangganDetail.Size = new Size(361, 176);
        grpPelangganDetail.Text = "Pratinjau Detail Pelanggan (Live API)";

        lblPelDetailId.AutoSize = false;
        lblPelDetailId.Font = new Font("Segoe UI", 9F);
        lblPelDetailId.ForeColor = Color.FromArgb(22, 132, 91);
        lblPelDetailId.Location = new Point(14, 24);
        lblPelDetailId.Name = "lblPelDetailId";
        lblPelDetailId.Size = new Size(332, 20);
        lblPelDetailId.Text = "ID Pelanggan: -";

        lblPelDetailNama.AutoSize = false;
        lblPelDetailNama.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        lblPelDetailNama.ForeColor = Color.FromArgb(36, 57, 46);
        lblPelDetailNama.Location = new Point(14, 46);
        lblPelDetailNama.Name = "lblPelDetailNama";
        lblPelDetailNama.Size = new Size(332, 22);
        lblPelDetailNama.Text = "Nama: -";

        lblPelDetailTelepon.AutoSize = false;
        lblPelDetailTelepon.Font = new Font("Segoe UI", 9F);
        lblPelDetailTelepon.ForeColor = Color.FromArgb(80, 96, 87);
        lblPelDetailTelepon.Location = new Point(14, 72);
        lblPelDetailTelepon.Name = "lblPelDetailTelepon";
        lblPelDetailTelepon.Size = new Size(332, 20);
        lblPelDetailTelepon.Text = "Telepon: -";

        lblPelDetailAlamat.AutoSize = false;
        lblPelDetailAlamat.Font = new Font("Segoe UI", 8.5F);
        lblPelDetailAlamat.ForeColor = Color.FromArgb(101, 116, 107);
        lblPelDetailAlamat.Location = new Point(14, 96);
        lblPelDetailAlamat.Name = "lblPelDetailAlamat";
        lblPelDetailAlamat.Size = new Size(332, 42);
        lblPelDetailAlamat.Text = "Alamat: -";

        lblPelDetailPesanan.AutoSize = false;
        lblPelDetailPesanan.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        lblPelDetailPesanan.ForeColor = Color.FromArgb(22, 132, 91);
        lblPelDetailPesanan.Location = new Point(14, 142);
        lblPelDetailPesanan.Name = "lblPelDetailPesanan";
        lblPelDetailPesanan.Size = new Size(332, 22);
        lblPelDetailPesanan.Text = "Riwayat Pesanan: -";

        //
        // pnlPelRightSpacer
        //
        pnlPelRightSpacer.Dock = DockStyle.Top;
        pnlPelRightSpacer.Location = new Point(14, 176);
        pnlPelRightSpacer.Name = "pnlPelRightSpacer";
        pnlPelRightSpacer.Size = new Size(361, 10);

        //
        // grpPelangganForm (Formulir Input & Aksi CRUD - Kanan Bawah)
        //
        grpPelangganForm.BackColor = Color.White;
        grpPelangganForm.Controls.Add(lblPelFormHint);
        grpPelangganForm.Controls.Add(btnPelClear);
        grpPelangganForm.Controls.Add(btnPelDelete);
        grpPelangganForm.Controls.Add(btnPelUpdate);
        grpPelangganForm.Controls.Add(btnPelAdd);
        grpPelangganForm.Controls.Add(txtPelAlamat);
        grpPelangganForm.Controls.Add(lblPelAlamat);
        grpPelangganForm.Controls.Add(txtPelTelepon);
        grpPelangganForm.Controls.Add(lblPelTelepon);
        grpPelangganForm.Controls.Add(txtPelNama);
        grpPelangganForm.Controls.Add(lblPelNama);
        grpPelangganForm.Dock = DockStyle.Fill;
        grpPelangganForm.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        grpPelangganForm.ForeColor = Color.FromArgb(36, 57, 46);
        grpPelangganForm.Location = new Point(14, 186);
        grpPelangganForm.Name = "grpPelangganForm";
        grpPelangganForm.Size = new Size(361, 398);
        grpPelangganForm.Text = "Kelola Data Pelanggan";

        lblPelNama.AutoSize = true;
        lblPelNama.Font = new Font("Segoe UI", 8.5F);
        lblPelNama.ForeColor = Color.FromArgb(89, 107, 96);
        lblPelNama.Location = new Point(14, 28);
        lblPelNama.Text = "Nama Lengkap";

        txtPelNama.Font = new Font("Segoe UI", 9F);
        txtPelNama.Location = new Point(14, 48);
        txtPelNama.Name = "txtPelNama";
        txtPelNama.PlaceholderText = "Contoh: Budi Santoso";
        txtPelNama.Size = new Size(332, 23);

        lblPelTelepon.AutoSize = true;
        lblPelTelepon.Font = new Font("Segoe UI", 8.5F);
        lblPelTelepon.ForeColor = Color.FromArgb(89, 107, 96);
        lblPelTelepon.Location = new Point(14, 82);
        lblPelTelepon.Text = "Nomor Telepon (min. 8 digit)";

        txtPelTelepon.Font = new Font("Segoe UI", 9F);
        txtPelTelepon.Location = new Point(14, 102);
        txtPelTelepon.Name = "txtPelTelepon";
        txtPelTelepon.PlaceholderText = "Contoh: 081234567890";
        txtPelTelepon.Size = new Size(332, 23);

        lblPelAlamat.AutoSize = true;
        lblPelAlamat.Font = new Font("Segoe UI", 8.5F);
        lblPelAlamat.ForeColor = Color.FromArgb(89, 107, 96);
        lblPelAlamat.Location = new Point(14, 136);
        lblPelAlamat.Text = "Alamat Lengkap";

        txtPelAlamat.Font = new Font("Segoe UI", 9F);
        txtPelAlamat.Location = new Point(14, 156);
        txtPelAlamat.Multiline = true;
        txtPelAlamat.Name = "txtPelAlamat";
        txtPelAlamat.PlaceholderText = "Contoh: Jl. Merdeka No. 10";
        txtPelAlamat.Size = new Size(332, 68);

        btnPelAdd.BackColor = Color.FromArgb(22, 132, 91);
        btnPelAdd.Cursor = Cursors.Hand;
        btnPelAdd.FlatAppearance.BorderSize = 0;
        btnPelAdd.FlatStyle = FlatStyle.Flat;
        btnPelAdd.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnPelAdd.ForeColor = Color.White;
        btnPelAdd.Location = new Point(14, 244);
        btnPelAdd.Name = "btnPelAdd";
        btnPelAdd.Size = new Size(160, 34);
        btnPelAdd.Text = "Tambah Baru";
        btnPelAdd.UseVisualStyleBackColor = false;
        btnPelAdd.Click += btnPelAdd_Click;

        btnPelUpdate.BackColor = Color.FromArgb(14, 112, 76);
        btnPelUpdate.Cursor = Cursors.Hand;
        btnPelUpdate.FlatAppearance.BorderSize = 0;
        btnPelUpdate.FlatStyle = FlatStyle.Flat;
        btnPelUpdate.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnPelUpdate.ForeColor = Color.White;
        btnPelUpdate.Location = new Point(186, 244);
        btnPelUpdate.Name = "btnPelUpdate";
        btnPelUpdate.Size = new Size(160, 34);
        btnPelUpdate.Text = "Simpan Perubahan";
        btnPelUpdate.UseVisualStyleBackColor = false;
        btnPelUpdate.Click += btnPelUpdate_Click;

        btnPelDelete.BackColor = Color.FromArgb(201, 74, 74);
        btnPelDelete.Cursor = Cursors.Hand;
        btnPelDelete.FlatAppearance.BorderSize = 0;
        btnPelDelete.FlatStyle = FlatStyle.Flat;
        btnPelDelete.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnPelDelete.ForeColor = Color.White;
        btnPelDelete.Location = new Point(14, 286);
        btnPelDelete.Name = "btnPelDelete";
        btnPelDelete.Size = new Size(160, 34);
        btnPelDelete.Text = "Hapus Pelanggan";
        btnPelDelete.UseVisualStyleBackColor = false;
        btnPelDelete.Click += btnPelDelete_Click;

        btnPelClear.BackColor = Color.FromArgb(245, 248, 246);
        btnPelClear.Cursor = Cursors.Hand;
        btnPelClear.FlatAppearance.BorderColor = Color.FromArgb(215, 226, 219);
        btnPelClear.FlatStyle = FlatStyle.Flat;
        btnPelClear.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnPelClear.ForeColor = Color.FromArgb(80, 96, 87);
        btnPelClear.Location = new Point(186, 286);
        btnPelClear.Name = "btnPelClear";
        btnPelClear.Size = new Size(160, 34);
        btnPelClear.Text = "Reset / Batal";
        btnPelClear.UseVisualStyleBackColor = false;
        btnPelClear.Click += btnPelClear_Click;

        lblPelFormHint.AutoSize = false;
        lblPelFormHint.Font = new Font("Segoe UI", 8F);
        lblPelFormHint.ForeColor = Color.FromArgb(128, 143, 134);
        lblPelFormHint.Location = new Point(14, 332);
        lblPelFormHint.Name = "lblPelFormHint";
        lblPelFormHint.Size = new Size(332, 46);
        lblPelFormHint.Text = "Silakan login dulu sebagai Staf atau Owner di panel kiri bawah untuk melihat dan mengelola data pelanggan.";

        //
        // pnlPelangganRight
        //
        pnlPelangganRight.Controls.Add(grpPelangganForm);
        pnlPelangganRight.Controls.Add(pnlPelRightSpacer);
        pnlPelangganRight.Controls.Add(grpPelangganDetail);
        pnlPelangganRight.Dock = DockStyle.Right;
        pnlPelangganRight.Location = new Point(534, 0);
        pnlPelangganRight.Name = "pnlPelangganRight";
        pnlPelangganRight.Padding = new Padding(14, 0, 0, 0);
        pnlPelangganRight.Size = new Size(375, 584);

        //
        // pnlPelanggan
        //
        pnlPelanggan.Controls.Add(pnlPelangganLeft);
        pnlPelanggan.Controls.Add(pnlPelangganRight);
        pnlPelanggan.Dock = DockStyle.Fill;
        pnlPelanggan.Location = new Point(18, 16);
        pnlPelanggan.Name = "pnlPelanggan";
        pnlPelanggan.Size = new Size(909, 584);
        pnlPelanggan.Visible = false;

        //
        // pnlPesananToolbar
        //
        btnRefreshPesanan.BackColor = Color.FromArgb(22, 132, 91);
        btnRefreshPesanan.Cursor = Cursors.Hand;
        btnRefreshPesanan.FlatAppearance.BorderSize = 0;
        btnRefreshPesanan.FlatStyle = FlatStyle.Flat;
        btnRefreshPesanan.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnRefreshPesanan.ForeColor = Color.White;
        btnRefreshPesanan.Location = new Point(0, 2);
        btnRefreshPesanan.Name = "btnRefreshPesanan";
        btnRefreshPesanan.Size = new Size(116, 30);
        btnRefreshPesanan.Text = "Refresh Data";
        btnRefreshPesanan.UseVisualStyleBackColor = false;
        btnRefreshPesanan.Click += btnRefreshPesanan_Click;

        cmbFilterStatusPesanan.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbFilterStatusPesanan.Font = new Font("Segoe UI", 9F);
        cmbFilterStatusPesanan.Location = new Point(124, 6);
        cmbFilterStatusPesanan.Name = "cmbFilterStatusPesanan";
        cmbFilterStatusPesanan.Size = new Size(150, 23);
        cmbFilterStatusPesanan.SelectedIndexChanged += cmbFilterStatusPesanan_SelectedIndexChanged;

        lblPesananCount.AutoSize = true;
        lblPesananCount.Font = new Font("Segoe UI", 9F);
        lblPesananCount.ForeColor = Color.FromArgb(101, 116, 107);
        lblPesananCount.Location = new Point(284, 9);
        lblPesananCount.Name = "lblPesananCount";
        lblPesananCount.Text = "0 pesanan";

        txtCariPesanan.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        txtCariPesanan.Font = new Font("Segoe UI", 9F);
        txtCariPesanan.Location = new Point(0, 40);
        txtCariPesanan.Name = "txtCariPesanan";
        txtCariPesanan.PlaceholderText = "Cari nomor nota, nama pelanggan, atau layanan...";
        txtCariPesanan.Size = new Size(524, 23);
        txtCariPesanan.TextChanged += txtCariPesanan_TextChanged;

        pnlPesananToolbar.Controls.Add(txtCariPesanan);
        pnlPesananToolbar.Controls.Add(lblPesananCount);
        pnlPesananToolbar.Controls.Add(cmbFilterStatusPesanan);
        pnlPesananToolbar.Controls.Add(btnRefreshPesanan);
        pnlPesananToolbar.Dock = DockStyle.Top;
        pnlPesananToolbar.Location = new Point(0, 0);
        pnlPesananToolbar.Name = "pnlPesananToolbar";
        pnlPesananToolbar.Size = new Size(524, 72);

        //
        // dgvPesanan
        //
        dgvPesanan.AllowUserToAddRows = false;
        dgvPesanan.AllowUserToDeleteRows = false;
        dgvPesanan.AllowUserToResizeRows = false;
        dgvPesanan.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill;
        dgvPesanan.BackgroundColor = Color.White;
        dgvPesanan.BorderStyle = BorderStyle.FixedSingle;
        dgvPesanan.ColumnHeadersHeight = 36;
        dgvPesanan.ColumnHeadersHeightSizeMode = DataGridViewColumnHeadersHeightSizeMode.DisableResizing;
        dgvPesanan.Dock = DockStyle.Fill;
        dgvPesanan.EnableHeadersVisualStyles = false;
        dgvPesanan.GridColor = Color.FromArgb(233, 239, 235);
        dgvPesanan.Location = new Point(0, 72);
        dgvPesanan.MultiSelect = false;
        dgvPesanan.Name = "dgvPesanan";
        dgvPesanan.ReadOnly = true;
        dgvPesanan.RowHeadersVisible = false;
        dgvPesanan.RowTemplate.Height = 32;
        dgvPesanan.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
        dgvPesanan.Size = new Size(524, 512);
        dgvPesanan.CellClick += dgvPesanan_CellClick;
        dgvPesanan.CellFormatting += dgvPesanan_CellFormatting;

        //
        // pnlPesananLeft
        //
        pnlPesananLeft.Controls.Add(dgvPesanan);
        pnlPesananLeft.Controls.Add(pnlPesananToolbar);
        pnlPesananLeft.Dock = DockStyle.Fill;
        pnlPesananLeft.Location = new Point(0, 0);
        pnlPesananLeft.Name = "pnlPesananLeft";
        pnlPesananLeft.Size = new Size(524, 584);

        //
        // grpPesananDetail (Pratinjau Detail & Kelola Status - Kanan Atas)
        //
        grpPesananDetail.BackColor = Color.White;
        grpPesananDetail.Controls.Add(lblPesDetailHint);
        grpPesananDetail.Controls.Add(btnPesDelete);
        grpPesananDetail.Controls.Add(btnPesUpdateStatus);
        grpPesananDetail.Controls.Add(cmbPesStatusBayar);
        grpPesananDetail.Controls.Add(lblPesStatusBayar);
        grpPesananDetail.Controls.Add(cmbPesStatusCucian);
        grpPesananDetail.Controls.Add(lblPesStatusCucian);
        grpPesananDetail.Controls.Add(lblPesDetailTotal);
        grpPesananDetail.Controls.Add(lblPesDetailExtra);
        grpPesananDetail.Controls.Add(lblPesDetailMetode);
        grpPesananDetail.Controls.Add(lblPesDetailLayanan);
        grpPesananDetail.Controls.Add(lblPesDetailPelanggan);
        grpPesananDetail.Controls.Add(lblPesDetailNota);
        grpPesananDetail.Dock = DockStyle.Top;
        grpPesananDetail.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        grpPesananDetail.ForeColor = Color.FromArgb(36, 57, 46);
        grpPesananDetail.Location = new Point(14, 0);
        grpPesananDetail.Name = "grpPesananDetail";
        grpPesananDetail.Size = new Size(371, 270);
        grpPesananDetail.Text = "Detail && Kelola Status Pesanan";

        lblPesDetailNota.AutoSize = false;
        lblPesDetailNota.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        lblPesDetailNota.ForeColor = Color.FromArgb(22, 132, 91);
        lblPesDetailNota.Location = new Point(14, 21);
        lblPesDetailNota.Name = "lblPesDetailNota";
        lblPesDetailNota.Size = new Size(342, 19);
        lblPesDetailNota.Text = "Nota: -  |  Tanggal: -";
        lblPesDetailNota.UseMnemonic = false;

        lblPesDetailPelanggan.AutoSize = false;
        lblPesDetailPelanggan.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        lblPesDetailPelanggan.ForeColor = Color.FromArgb(36, 57, 46);
        lblPesDetailPelanggan.Location = new Point(14, 41);
        lblPesDetailPelanggan.Name = "lblPesDetailPelanggan";
        lblPesDetailPelanggan.Size = new Size(342, 19);
        lblPesDetailPelanggan.Text = "Pelanggan: -";
        lblPesDetailPelanggan.UseMnemonic = false;

        lblPesDetailLayanan.AutoSize = false;
        lblPesDetailLayanan.Font = new Font("Segoe UI", 8.5F);
        lblPesDetailLayanan.ForeColor = Color.FromArgb(80, 96, 87);
        lblPesDetailLayanan.Location = new Point(14, 61);
        lblPesDetailLayanan.Name = "lblPesDetailLayanan";
        lblPesDetailLayanan.Size = new Size(342, 19);
        lblPesDetailLayanan.Text = "Layanan: -";
        lblPesDetailLayanan.UseMnemonic = false;

        lblPesDetailMetode.AutoSize = false;
        lblPesDetailMetode.Font = new Font("Segoe UI", 8.5F);
        lblPesDetailMetode.ForeColor = Color.FromArgb(80, 96, 87);
        lblPesDetailMetode.Location = new Point(14, 81);
        lblPesDetailMetode.Name = "lblPesDetailMetode";
        lblPesDetailMetode.Size = new Size(342, 19);
        lblPesDetailMetode.Text = "Metode: -  |  Kasir: -";
        lblPesDetailMetode.UseMnemonic = false;

        lblPesDetailExtra.AutoSize = false;
        lblPesDetailExtra.Font = new Font("Segoe UI", 8F);
        lblPesDetailExtra.ForeColor = Color.FromArgb(101, 116, 107);
        lblPesDetailExtra.Location = new Point(14, 101);
        lblPesDetailExtra.Name = "lblPesDetailExtra";
        lblPesDetailExtra.Size = new Size(342, 34);
        lblPesDetailExtra.Text = "Info tambahan: -";
        lblPesDetailExtra.UseMnemonic = false;

        lblPesDetailTotal.AutoSize = false;
        lblPesDetailTotal.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        lblPesDetailTotal.ForeColor = Color.FromArgb(22, 132, 91);
        lblPesDetailTotal.Location = new Point(14, 137);
        lblPesDetailTotal.Name = "lblPesDetailTotal";
        lblPesDetailTotal.Size = new Size(342, 21);
        lblPesDetailTotal.Text = "Total Tagihan: -";
        lblPesDetailTotal.UseMnemonic = false;

        lblPesStatusCucian.AutoSize = true;
        lblPesStatusCucian.Font = new Font("Segoe UI", 8F);
        lblPesStatusCucian.ForeColor = Color.FromArgb(89, 107, 96);
        lblPesStatusCucian.Location = new Point(14, 162);
        lblPesStatusCucian.Text = "Status Cucian";

        cmbPesStatusCucian.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbPesStatusCucian.Font = new Font("Segoe UI", 9F);
        cmbPesStatusCucian.Location = new Point(14, 180);
        cmbPesStatusCucian.Name = "cmbPesStatusCucian";
        cmbPesStatusCucian.Size = new Size(164, 23);

        lblPesStatusBayar.AutoSize = true;
        lblPesStatusBayar.Font = new Font("Segoe UI", 8F);
        lblPesStatusBayar.ForeColor = Color.FromArgb(89, 107, 96);
        lblPesStatusBayar.Location = new Point(190, 162);
        lblPesStatusBayar.Text = "Status Pembayaran";

        cmbPesStatusBayar.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbPesStatusBayar.Font = new Font("Segoe UI", 9F);
        cmbPesStatusBayar.Location = new Point(190, 180);
        cmbPesStatusBayar.Name = "cmbPesStatusBayar";
        cmbPesStatusBayar.Size = new Size(164, 23);

        btnPesUpdateStatus.BackColor = Color.FromArgb(14, 112, 76);
        btnPesUpdateStatus.Cursor = Cursors.Hand;
        btnPesUpdateStatus.FlatAppearance.BorderSize = 0;
        btnPesUpdateStatus.FlatStyle = FlatStyle.Flat;
        btnPesUpdateStatus.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnPesUpdateStatus.ForeColor = Color.White;
        btnPesUpdateStatus.Location = new Point(14, 212);
        btnPesUpdateStatus.Name = "btnPesUpdateStatus";
        btnPesUpdateStatus.Size = new Size(164, 32);
        btnPesUpdateStatus.Text = "Simpan Status";
        btnPesUpdateStatus.UseVisualStyleBackColor = false;
        btnPesUpdateStatus.Click += btnPesUpdateStatus_Click;

        btnPesDelete.BackColor = Color.FromArgb(201, 74, 74);
        btnPesDelete.Cursor = Cursors.Hand;
        btnPesDelete.FlatAppearance.BorderSize = 0;
        btnPesDelete.FlatStyle = FlatStyle.Flat;
        btnPesDelete.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnPesDelete.ForeColor = Color.White;
        btnPesDelete.Location = new Point(190, 212);
        btnPesDelete.Name = "btnPesDelete";
        btnPesDelete.Size = new Size(164, 32);
        btnPesDelete.Text = "Hapus Pesanan";
        btnPesDelete.UseVisualStyleBackColor = false;
        btnPesDelete.Click += btnPesDelete_Click;

        lblPesDetailHint.AutoSize = false;
        lblPesDetailHint.Font = new Font("Segoe UI", 7.5F);
        lblPesDetailHint.ForeColor = Color.FromArgb(128, 143, 134);
        lblPesDetailHint.Location = new Point(14, 248);
        lblPesDetailHint.Name = "lblPesDetailHint";
        lblPesDetailHint.Size = new Size(342, 16);
        lblPesDetailHint.Text = "Pilih pesanan pada tabel di kiri untuk kelola status atau hapus.";

        //
        // pnlPesRightSpacer
        //
        pnlPesRightSpacer.Dock = DockStyle.Top;
        pnlPesRightSpacer.Location = new Point(14, 270);
        pnlPesRightSpacer.Name = "pnlPesRightSpacer";
        pnlPesRightSpacer.Size = new Size(371, 8);

        //
        // grpPesananForm (Formulir Buat Pesanan Baru - Kanan Bawah)
        //
        grpPesananForm.BackColor = Color.White;
        grpPesananForm.Controls.Add(lblPesFormHint);
        grpPesananForm.Controls.Add(btnPesReset);
        grpPesananForm.Controls.Add(btnPesCreate);
        grpPesananForm.Controls.Add(pnlPesEstimasi);
        grpPesananForm.Controls.Add(cmbPesBayar);
        grpPesananForm.Controls.Add(lblPesBayar);
        grpPesananForm.Controls.Add(txtPesJumlah);
        grpPesananForm.Controls.Add(lblPesJumlah);
        grpPesananForm.Controls.Add(cmbPesLayanan);
        grpPesananForm.Controls.Add(lblPesLayanan);
        grpPesananForm.Controls.Add(cmbPesPelanggan);
        grpPesananForm.Controls.Add(lblPesPelanggan);
        grpPesananForm.Dock = DockStyle.Fill;
        grpPesananForm.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        grpPesananForm.ForeColor = Color.FromArgb(36, 57, 46);
        grpPesananForm.Location = new Point(14, 278);
        grpPesananForm.Name = "grpPesananForm";
        grpPesananForm.Size = new Size(371, 306);
        grpPesananForm.Text = "Buat Pesanan Baru";

        lblPesPelanggan.AutoSize = true;
        lblPesPelanggan.Font = new Font("Segoe UI", 8.5F);
        lblPesPelanggan.ForeColor = Color.FromArgb(89, 107, 96);
        lblPesPelanggan.Location = new Point(14, 21);
        lblPesPelanggan.Text = "Pelanggan";

        cmbPesPelanggan.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbPesPelanggan.Font = new Font("Segoe UI", 9F);
        cmbPesPelanggan.Location = new Point(14, 38);
        cmbPesPelanggan.Name = "cmbPesPelanggan";
        cmbPesPelanggan.Size = new Size(340, 23);

        lblPesLayanan.AutoSize = true;
        lblPesLayanan.Font = new Font("Segoe UI", 8.5F);
        lblPesLayanan.ForeColor = Color.FromArgb(89, 107, 96);
        lblPesLayanan.Location = new Point(14, 67);
        lblPesLayanan.Text = "Jenis Layanan";

        cmbPesLayanan.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbPesLayanan.Font = new Font("Segoe UI", 9F);
        cmbPesLayanan.Location = new Point(14, 84);
        cmbPesLayanan.Name = "cmbPesLayanan";
        cmbPesLayanan.Size = new Size(340, 23);
        cmbPesLayanan.SelectedIndexChanged += cmbPesLayanan_SelectedIndexChanged;

        lblPesJumlah.AutoSize = true;
        lblPesJumlah.Font = new Font("Segoe UI", 8.5F);
        lblPesJumlah.ForeColor = Color.FromArgb(89, 107, 96);
        lblPesJumlah.Location = new Point(14, 113);
        lblPesJumlah.Text = "Jumlah (kg)";

        txtPesJumlah.Font = new Font("Segoe UI", 9F);
        txtPesJumlah.Location = new Point(14, 130);
        txtPesJumlah.Name = "txtPesJumlah";
        txtPesJumlah.Size = new Size(164, 23);
        txtPesJumlah.Text = "1";
        txtPesJumlah.TextChanged += txtPesJumlah_TextChanged;

        lblPesBayar.AutoSize = true;
        lblPesBayar.Font = new Font("Segoe UI", 8.5F);
        lblPesBayar.ForeColor = Color.FromArgb(89, 107, 96);
        lblPesBayar.Location = new Point(190, 113);
        lblPesBayar.Text = "Status Bayar Awal";

        cmbPesBayar.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbPesBayar.Font = new Font("Segoe UI", 9F);
        cmbPesBayar.Location = new Point(190, 130);
        cmbPesBayar.Name = "cmbPesBayar";
        cmbPesBayar.Size = new Size(164, 23);

        pnlPesEstimasi.BackColor = Color.FromArgb(234, 247, 240);
        pnlPesEstimasi.Controls.Add(lblPesEstimasiVal);
        pnlPesEstimasi.Controls.Add(lblPesEstimasiTitle);
        pnlPesEstimasi.Location = new Point(14, 162);
        pnlPesEstimasi.Name = "pnlPesEstimasi";
        pnlPesEstimasi.Size = new Size(340, 34);

        lblPesEstimasiTitle.AutoSize = true;
        lblPesEstimasiTitle.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        lblPesEstimasiTitle.ForeColor = Color.FromArgb(14, 112, 76);
        lblPesEstimasiTitle.Location = new Point(12, 9);
        lblPesEstimasiTitle.Name = "lblPesEstimasiTitle";
        lblPesEstimasiTitle.Text = "Estimasi Biaya";

        lblPesEstimasiVal.AutoSize = false;
        lblPesEstimasiVal.Font = new Font("Segoe UI", 11F, FontStyle.Bold);
        lblPesEstimasiVal.ForeColor = Color.FromArgb(22, 132, 91);
        lblPesEstimasiVal.Location = new Point(150, 6);
        lblPesEstimasiVal.Name = "lblPesEstimasiVal";
        lblPesEstimasiVal.Size = new Size(178, 22);
        lblPesEstimasiVal.Text = "Rp 0";
        lblPesEstimasiVal.TextAlign = ContentAlignment.MiddleRight;

        btnPesCreate.BackColor = Color.FromArgb(22, 132, 91);
        btnPesCreate.Cursor = Cursors.Hand;
        btnPesCreate.FlatAppearance.BorderSize = 0;
        btnPesCreate.FlatStyle = FlatStyle.Flat;
        btnPesCreate.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnPesCreate.ForeColor = Color.White;
        btnPesCreate.Location = new Point(14, 206);
        btnPesCreate.Name = "btnPesCreate";
        btnPesCreate.Size = new Size(164, 34);
        btnPesCreate.Text = "Simpan Pesanan";
        btnPesCreate.UseVisualStyleBackColor = false;
        btnPesCreate.Click += btnPesCreate_Click;

        btnPesReset.BackColor = Color.FromArgb(245, 248, 246);
        btnPesReset.Cursor = Cursors.Hand;
        btnPesReset.FlatAppearance.BorderColor = Color.FromArgb(215, 226, 219);
        btnPesReset.FlatStyle = FlatStyle.Flat;
        btnPesReset.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnPesReset.ForeColor = Color.FromArgb(80, 96, 87);
        btnPesReset.Location = new Point(190, 206);
        btnPesReset.Name = "btnPesReset";
        btnPesReset.Size = new Size(164, 34);
        btnPesReset.Text = "Reset Form";
        btnPesReset.UseVisualStyleBackColor = false;
        btnPesReset.Click += btnPesReset_Click;

        lblPesFormHint.AutoSize = false;
        lblPesFormHint.Font = new Font("Segoe UI", 8F);
        lblPesFormHint.ForeColor = Color.FromArgb(128, 143, 134);
        lblPesFormHint.Location = new Point(14, 246);
        lblPesFormHint.Name = "lblPesFormHint";
        lblPesFormHint.Size = new Size(340, 38);
        lblPesFormHint.Text = "Silakan login dulu sebagai Staf atau Owner di panel kiri bawah untuk mengelola dan membuat pesanan.";

        //
        // pnlPesananRight
        //
        pnlPesananRight.Controls.Add(grpPesananForm);
        pnlPesananRight.Controls.Add(pnlPesRightSpacer);
        pnlPesananRight.Controls.Add(grpPesananDetail);
        pnlPesananRight.Dock = DockStyle.Right;
        pnlPesananRight.Location = new Point(524, 0);
        pnlPesananRight.Name = "pnlPesananRight";
        pnlPesananRight.Padding = new Padding(14, 0, 0, 0);
        pnlPesananRight.Size = new Size(385, 584);

        //
        // pnlPesanan
        //
        pnlPesanan.Controls.Add(pnlPesananLeft);
        pnlPesanan.Controls.Add(pnlPesananRight);
        pnlPesanan.Dock = DockStyle.Fill;
        pnlPesanan.Location = new Point(18, 16);
        pnlPesanan.Name = "pnlPesanan";
        pnlPesanan.Size = new Size(909, 584);
        pnlPesanan.Visible = false;

        //
        // ucDashboard (Menu Dashboard sebagai UserControl terpisah)
        //
        ucDashboard.Dock = DockStyle.Fill;
        ucDashboard.Location = new Point(18, 16);
        ucDashboard.Name = "ucDashboard";
        ucDashboard.Size = new Size(909, 584);
        ucDashboard.Visible = false;

        //
        // ucLaporan (Menu Laporan sebagai UserControl terpisah)
        //
        ucLaporan.Dock = DockStyle.Fill;
        ucLaporan.Location = new Point(18, 16);
        ucLaporan.Name = "ucLaporan";
        ucLaporan.Size = new Size(909, 584);
        ucLaporan.Visible = false;

        //
        // ucProses (Menu Proses Laundry sebagai UserControl terpisah)
        //
        ucProses.Dock = DockStyle.Fill;
        ucProses.Location = new Point(18, 16);
        ucProses.Name = "ucProses";
        ucProses.Size = new Size(909, 584);
        ucProses.Visible = false;

        //
        // ucPembayaran (Menu Pembayaran sebagai UserControl terpisah)
        //
        ucPembayaran.Dock = DockStyle.Fill;
        ucPembayaran.Location = new Point(18, 16);
        ucPembayaran.Name = "ucPembayaran";
        ucPembayaran.Size = new Size(909, 584);
        ucPembayaran.Visible = false;

        //
        // pnlContent
        //
        pnlContent.BackColor = Color.FromArgb(246, 248, 247);
        pnlContent.Controls.Add(pnlPlaceholder);
        pnlContent.Controls.Add(ucPembayaran);
        pnlContent.Controls.Add(ucProses);
        pnlContent.Controls.Add(ucLaporan);
        pnlContent.Controls.Add(ucDashboard);
        pnlContent.Controls.Add(pnlPesanan);
        pnlContent.Controls.Add(pnlPelanggan);
        pnlContent.Controls.Add(pnlLayanan);
        pnlContent.Dock = DockStyle.Fill;
        pnlContent.Location = new Point(235, 64);
        pnlContent.Name = "pnlContent";
        pnlContent.Padding = new Padding(18, 16, 18, 16);
        pnlContent.Size = new Size(945, 616);

        //
        // MainForm
        //
        AutoScaleDimensions = new SizeF(7F, 15F);
        AutoScaleMode = AutoScaleMode.Font;
        BackColor = Color.FromArgb(246, 248, 247);
        ClientSize = new Size(1180, 680);
        Controls.Add(pnlContent);
        Controls.Add(pnlHeader);
        Controls.Add(pnlSidebar);
        Font = new Font("Segoe UI", 9F);
        MinimumSize = new Size(1080, 660);
        Name = "MainForm";
        StartPosition = FormStartPosition.CenterScreen;
        Text = "Laundry Ceria - Aplikasi Desktop";
        Load += MainForm_Load;

        pnlSidebar.ResumeLayout(false);
        pnlSidebar.PerformLayout();
        pnlAuth.ResumeLayout(false);
        pnlAuth.PerformLayout();
        pnlLoggedIn.ResumeLayout(false);
        pnlHeader.ResumeLayout(false);
        pnlHeader.PerformLayout();
        pnlContent.ResumeLayout(false);
        pnlLayanan.ResumeLayout(false);
        pnlLayananLeft.ResumeLayout(false);
        pnlToolbar.ResumeLayout(false);
        pnlToolbar.PerformLayout();
        ((System.ComponentModel.ISupportInitialize)dgvLayanan).EndInit();
        pnlLayananRight.ResumeLayout(false);
        grpDetail.ResumeLayout(false);
        grpForm.ResumeLayout(false);
        grpForm.PerformLayout();
        pnlPlaceholder.ResumeLayout(false);
        pnlPlaceholderCard.ResumeLayout(false);
        pnlPlaceholderCard.PerformLayout();
        pnlPelanggan.ResumeLayout(false);
        pnlPelangganLeft.ResumeLayout(false);
        pnlPelangganToolbar.ResumeLayout(false);
        pnlPelangganToolbar.PerformLayout();
        ((System.ComponentModel.ISupportInitialize)dgvPelanggan).EndInit();
        pnlPelangganRight.ResumeLayout(false);
        grpPelangganDetail.ResumeLayout(false);
        grpPelangganForm.ResumeLayout(false);
        grpPelangganForm.PerformLayout();
        pnlPesanan.ResumeLayout(false);
        pnlPesananLeft.ResumeLayout(false);
        pnlPesananToolbar.ResumeLayout(false);
        pnlPesananToolbar.PerformLayout();
        ((System.ComponentModel.ISupportInitialize)dgvPesanan).EndInit();
        pnlPesananRight.ResumeLayout(false);
        grpPesananDetail.ResumeLayout(false);
        grpPesananDetail.PerformLayout();
        grpPesananForm.ResumeLayout(false);
        grpPesananForm.PerformLayout();
        pnlPesEstimasi.ResumeLayout(false);
        pnlPesEstimasi.PerformLayout();
        ResumeLayout(false);
    }

    private void SetupMenuButton(Button btn, string name, string text, int top, int tabIndex)
    {
        btn.BackColor = Color.White;
        btn.Cursor = Cursors.Hand;
        btn.FlatAppearance.BorderSize = 0;
        btn.FlatAppearance.MouseOverBackColor = Color.FromArgb(244, 250, 246);
        btn.FlatStyle = FlatStyle.Flat;
        btn.Font = new Font("Segoe UI", 9.5F);
        btn.ForeColor = Color.FromArgb(101, 116, 107);
        btn.Location = new Point(12, top);
        btn.Name = name;
        btn.Padding = new Padding(10, 0, 0, 0);
        btn.Size = new Size(210, 32);
        btn.TabIndex = tabIndex;
        btn.Text = text;
        btn.TextAlign = ContentAlignment.MiddleLeft;
        btn.UseVisualStyleBackColor = false;
        btn.Click += MenuButton_Click;
    }
}
