namespace CeriaLaundry.Desktop.Controls;

partial class DashboardControl
{
    private System.ComponentModel.IContainer components = null!;

    // Toolbar atas
    private Panel pnlToolbar = null!;
    private Button btnRefresh = null!;
    private Button btnBuatPesanan = null!;
    private Label lblStatusInfo = null!;

    // 4 Kartu statistik (baris atas)
    private TableLayoutPanel tlpStats = null!;
    private Panel cardTotalPesanan = null!;
    private Panel accentTotalPesanan = null!;
    private Label lblStatPesananTitle = null!;
    private Label lblStatPesananValue = null!;
    private Label lblStatPesananFoot = null!;

    private Panel cardTotalPelanggan = null!;
    private Panel accentTotalPelanggan = null!;
    private Label lblStatPelangganTitle = null!;
    private Label lblStatPelangganValue = null!;
    private Label lblStatPelangganFoot = null!;

    private Panel cardPendapatan = null!;
    private Panel accentPendapatan = null!;
    private Label lblStatPendapatanTitle = null!;
    private Label lblStatPendapatanValue = null!;
    private Label lblStatPendapatanFoot = null!;

    private Panel cardPerluDiproses = null!;
    private Panel accentPerluDiproses = null!;
    private Label lblStatProsesTitle = null!;
    private Label lblStatProsesValue = null!;
    private Label lblStatProsesFoot = null!;

    // Area utama 2 kolom (kiri: Pesanan Terbaru, kanan: Ringkasan Layanan & Aktivitas)
    private Panel pnlBodySpacer = null!;
    private TableLayoutPanel tlpBody = null!;

    // Panel Kiri: Pesanan Terbaru
    private Panel pnlOrdersCard = null!;
    private Panel pnlOrdersHead = null!;
    private Label lblOrdersTitle = null!;
    private Label lblOrdersSub = null!;
    private Button btnLihatSemua = null!;
    private DataGridView dgvRecentOrders = null!;
    private Label lblOrdersEmpty = null!;

    // Panel Kanan
    private TableLayoutPanel tlpRight = null!;

    // Kanan Atas: Ringkasan Layanan
    private Panel pnlServicesCard = null!;
    private Panel pnlServicesHead = null!;
    private Label lblServicesTitle = null!;
    private Label lblServicesSub = null!;
    private Label lblServicesCount = null!;
    private DataGridView dgvServices = null!;
    private Label lblServicesEmpty = null!;

    // Kanan Bawah: Aktivitas Pesanan Terbaru
    private Panel pnlActivityCard = null!;
    private Panel pnlActivityHead = null!;
    private Label lblActivityTitle = null!;
    private Label lblActivitySub = null!;
    private Label lblActivityBadge = null!;
    private Panel pnlActivityList = null!;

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
        pnlToolbar = new Panel();
        btnRefresh = new Button();
        btnBuatPesanan = new Button();
        lblStatusInfo = new Label();

        tlpStats = new TableLayoutPanel();
        cardTotalPesanan = new Panel();
        accentTotalPesanan = new Panel();
        lblStatPesananTitle = new Label();
        lblStatPesananValue = new Label();
        lblStatPesananFoot = new Label();

        cardTotalPelanggan = new Panel();
        accentTotalPelanggan = new Panel();
        lblStatPelangganTitle = new Label();
        lblStatPelangganValue = new Label();
        lblStatPelangganFoot = new Label();

        cardPendapatan = new Panel();
        accentPendapatan = new Panel();
        lblStatPendapatanTitle = new Label();
        lblStatPendapatanValue = new Label();
        lblStatPendapatanFoot = new Label();

        cardPerluDiproses = new Panel();
        accentPerluDiproses = new Panel();
        lblStatProsesTitle = new Label();
        lblStatProsesValue = new Label();
        lblStatProsesFoot = new Label();

        pnlBodySpacer = new Panel();
        tlpBody = new TableLayoutPanel();

        pnlOrdersCard = new Panel();
        pnlOrdersHead = new Panel();
        lblOrdersTitle = new Label();
        lblOrdersSub = new Label();
        btnLihatSemua = new Button();
        dgvRecentOrders = new DataGridView();
        lblOrdersEmpty = new Label();

        tlpRight = new TableLayoutPanel();

        pnlServicesCard = new Panel();
        pnlServicesHead = new Panel();
        lblServicesTitle = new Label();
        lblServicesSub = new Label();
        lblServicesCount = new Label();
        dgvServices = new DataGridView();
        lblServicesEmpty = new Label();

        pnlActivityCard = new Panel();
        pnlActivityHead = new Panel();
        lblActivityTitle = new Label();
        lblActivitySub = new Label();
        lblActivityBadge = new Label();
        pnlActivityList = new Panel();

        pnlToolbar.SuspendLayout();
        tlpStats.SuspendLayout();
        cardTotalPesanan.SuspendLayout();
        cardTotalPelanggan.SuspendLayout();
        cardPendapatan.SuspendLayout();
        cardPerluDiproses.SuspendLayout();
        tlpBody.SuspendLayout();
        pnlOrdersCard.SuspendLayout();
        pnlOrdersHead.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)dgvRecentOrders).BeginInit();
        tlpRight.SuspendLayout();
        pnlServicesCard.SuspendLayout();
        pnlServicesHead.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)dgvServices).BeginInit();
        pnlActivityCard.SuspendLayout();
        pnlActivityHead.SuspendLayout();
        SuspendLayout();

        //
        // Toolbar atas
        //
        btnRefresh.BackColor = Color.FromArgb(22, 132, 91);
        btnRefresh.Cursor = Cursors.Hand;
        btnRefresh.FlatAppearance.BorderSize = 0;
        btnRefresh.FlatStyle = FlatStyle.Flat;
        btnRefresh.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnRefresh.ForeColor = Color.White;
        btnRefresh.Location = new Point(0, 2);
        btnRefresh.Name = "btnRefresh";
        btnRefresh.Size = new Size(122, 32);
        btnRefresh.TabIndex = 0;
        btnRefresh.Text = "Refresh Data";
        btnRefresh.UseVisualStyleBackColor = false;
        btnRefresh.Click += btnRefresh_Click;

        btnBuatPesanan.BackColor = Color.FromArgb(14, 112, 76);
        btnBuatPesanan.Cursor = Cursors.Hand;
        btnBuatPesanan.FlatAppearance.BorderSize = 0;
        btnBuatPesanan.FlatStyle = FlatStyle.Flat;
        btnBuatPesanan.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnBuatPesanan.ForeColor = Color.White;
        btnBuatPesanan.Location = new Point(130, 2);
        btnBuatPesanan.Name = "btnBuatPesanan";
        btnBuatPesanan.Size = new Size(134, 32);
        btnBuatPesanan.TabIndex = 1;
        btnBuatPesanan.Text = "+ Buat Pesanan";
        btnBuatPesanan.UseVisualStyleBackColor = false;
        btnBuatPesanan.Click += btnBuatPesanan_Click;

        lblStatusInfo.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblStatusInfo.AutoEllipsis = true;
        lblStatusInfo.Font = new Font("Segoe UI", 8.5F);
        lblStatusInfo.ForeColor = Color.FromArgb(101, 116, 107);
        lblStatusInfo.Location = new Point(276, 8);
        lblStatusInfo.Name = "lblStatusInfo";
        lblStatusInfo.Size = new Size(630, 20);
        lblStatusInfo.Text = "Silakan login dulu di panel kiri bawah untuk melihat ringkasan dashboard.";

        pnlToolbar.Controls.Add(lblStatusInfo);
        pnlToolbar.Controls.Add(btnBuatPesanan);
        pnlToolbar.Controls.Add(btnRefresh);
        pnlToolbar.Dock = DockStyle.Top;
        pnlToolbar.Location = new Point(0, 0);
        pnlToolbar.Name = "pnlToolbar";
        pnlToolbar.Size = new Size(909, 44);

        //
        // tlpStats (4 kartu statistik sejajar)
        //
        tlpStats.ColumnCount = 4;
        tlpStats.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
        tlpStats.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
        tlpStats.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
        tlpStats.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
        tlpStats.RowCount = 1;
        tlpStats.RowStyles.Add(new RowStyle(SizeType.Percent, 100F));
        tlpStats.Dock = DockStyle.Top;
        tlpStats.Location = new Point(0, 44);
        tlpStats.Name = "tlpStats";
        tlpStats.Size = new Size(909, 104);

        SetupStatCard(
            cardTotalPesanan, accentTotalPesanan,
            lblStatPesananTitle, lblStatPesananValue, lblStatPesananFoot,
            "Total Pesanan", "0", "0 selesai",
            Color.FromArgb(22, 132, 91), new Padding(0, 0, 6, 0)
        );
        SetupStatCard(
            cardTotalPelanggan, accentTotalPelanggan,
            lblStatPelangganTitle, lblStatPelangganValue, lblStatPelangganFoot,
            "Total Pelanggan", "0", "0 layanan aktif",
            Color.FromArgb(37, 99, 235), new Padding(4, 0, 4, 0)
        );
        SetupStatCard(
            cardPendapatan, accentPendapatan,
            lblStatPendapatanTitle, lblStatPendapatanValue, lblStatPendapatanFoot,
            "Pendapatan Lunas", "Rp 0", "0 transaksi lunas",
            Color.FromArgb(217, 119, 6), new Padding(4, 0, 4, 0)
        );
        SetupStatCard(
            cardPerluDiproses, accentPerluDiproses,
            lblStatProsesTitle, lblStatProsesValue, lblStatProsesFoot,
            "Perlu Diproses", "0", "Belum bayar: Rp 0",
            Color.FromArgb(124, 58, 237), new Padding(6, 0, 0, 0)
        );

        tlpStats.Controls.Add(cardTotalPesanan, 0, 0);
        tlpStats.Controls.Add(cardTotalPelanggan, 1, 0);
        tlpStats.Controls.Add(cardPendapatan, 2, 0);
        tlpStats.Controls.Add(cardPerluDiproses, 3, 0);

        //
        // pnlBodySpacer
        //
        pnlBodySpacer.Dock = DockStyle.Top;
        pnlBodySpacer.Location = new Point(0, 148);
        pnlBodySpacer.Name = "pnlBodySpacer";
        pnlBodySpacer.Size = new Size(909, 12);

        //
        // tlpBody (2 kolom: Kiri Pesanan Terbaru, Kanan Layanan + Aktivitas)
        //
        tlpBody.ColumnCount = 2;
        tlpBody.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 58F));
        tlpBody.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 42F));
        tlpBody.RowCount = 1;
        tlpBody.RowStyles.Add(new RowStyle(SizeType.Percent, 100F));
        tlpBody.Dock = DockStyle.Fill;
        tlpBody.Location = new Point(0, 160);
        tlpBody.Name = "tlpBody";
        tlpBody.Size = new Size(909, 424);

        //
        // pnlOrdersCard (Kiri)
        //
        pnlOrdersCard.BackColor = Color.White;
        pnlOrdersCard.BorderStyle = BorderStyle.FixedSingle;
        pnlOrdersCard.Dock = DockStyle.Fill;
        pnlOrdersCard.Margin = new Padding(0, 0, 7, 0);
        pnlOrdersCard.Padding = new Padding(12);
        pnlOrdersCard.Name = "pnlOrdersCard";

        lblOrdersTitle.AutoSize = true;
        lblOrdersTitle.Font = new Font("Segoe UI", 10.5F, FontStyle.Bold);
        lblOrdersTitle.ForeColor = Color.FromArgb(36, 57, 46);
        lblOrdersTitle.Location = new Point(0, 0);
        lblOrdersTitle.Text = "Pesanan Terbaru";

        lblOrdersSub.AutoSize = true;
        lblOrdersSub.Font = new Font("Segoe UI", 8F);
        lblOrdersSub.ForeColor = Color.FromArgb(128, 143, 134);
        lblOrdersSub.Location = new Point(0, 20);
        lblOrdersSub.Text = "5 pesanan terakhir dari server";

        btnLihatSemua.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        btnLihatSemua.BackColor = Color.FromArgb(234, 247, 240);
        btnLihatSemua.Cursor = Cursors.Hand;
        btnLihatSemua.FlatAppearance.BorderSize = 0;
        btnLihatSemua.FlatStyle = FlatStyle.Flat;
        btnLihatSemua.Font = new Font("Segoe UI", 8F, FontStyle.Bold);
        btnLihatSemua.ForeColor = Color.FromArgb(19, 132, 87);
        btnLihatSemua.Location = new Point(400, 4);
        btnLihatSemua.Name = "btnLihatSemua";
        btnLihatSemua.Size = new Size(96, 28);
        btnLihatSemua.Text = "Lihat Semua";
        btnLihatSemua.UseVisualStyleBackColor = false;
        btnLihatSemua.Click += btnLihatSemua_Click;

        pnlOrdersHead.Controls.Add(btnLihatSemua);
        pnlOrdersHead.Controls.Add(lblOrdersSub);
        pnlOrdersHead.Controls.Add(lblOrdersTitle);
        pnlOrdersHead.Dock = DockStyle.Top;
        pnlOrdersHead.Location = new Point(12, 12);
        pnlOrdersHead.Name = "pnlOrdersHead";
        pnlOrdersHead.Size = new Size(496, 44);

        dgvRecentOrders.AllowUserToAddRows = false;
        dgvRecentOrders.AllowUserToDeleteRows = false;
        dgvRecentOrders.AllowUserToResizeRows = false;
        dgvRecentOrders.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill;
        dgvRecentOrders.BackgroundColor = Color.White;
        dgvRecentOrders.BorderStyle = BorderStyle.FixedSingle;
        dgvRecentOrders.ColumnHeadersHeight = 34;
        dgvRecentOrders.ColumnHeadersHeightSizeMode = DataGridViewColumnHeadersHeightSizeMode.DisableResizing;
        dgvRecentOrders.Dock = DockStyle.Fill;
        dgvRecentOrders.EnableHeadersVisualStyles = false;
        dgvRecentOrders.GridColor = Color.FromArgb(233, 239, 235);
        dgvRecentOrders.Location = new Point(12, 56);
        dgvRecentOrders.MultiSelect = false;
        dgvRecentOrders.Name = "dgvRecentOrders";
        dgvRecentOrders.ReadOnly = true;
        dgvRecentOrders.RowHeadersVisible = false;
        dgvRecentOrders.RowTemplate.Height = 34;
        dgvRecentOrders.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
        dgvRecentOrders.CellFormatting += dgvRecentOrders_CellFormatting;

        lblOrdersEmpty.Dock = DockStyle.Bottom;
        lblOrdersEmpty.Font = new Font("Segoe UI", 8.5F);
        lblOrdersEmpty.ForeColor = Color.FromArgb(128, 143, 134);
        lblOrdersEmpty.Height = 28;
        lblOrdersEmpty.Text = "Belum ada data pesanan. Silakan login lalu klik Refresh Data.";
        lblOrdersEmpty.TextAlign = ContentAlignment.MiddleCenter;

        pnlOrdersCard.Controls.Add(dgvRecentOrders);
        pnlOrdersCard.Controls.Add(lblOrdersEmpty);
        pnlOrdersCard.Controls.Add(pnlOrdersHead);

        //
        // tlpRight (Kanan: Ringkasan Layanan + Aktivitas Terbaru)
        //
        tlpRight.ColumnCount = 1;
        tlpRight.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 100F));
        tlpRight.RowCount = 2;
        tlpRight.RowStyles.Add(new RowStyle(SizeType.Percent, 52F));
        tlpRight.RowStyles.Add(new RowStyle(SizeType.Percent, 48F));
        tlpRight.Dock = DockStyle.Fill;
        tlpRight.Margin = new Padding(7, 0, 0, 0);
        tlpRight.Name = "tlpRight";

        //
        // pnlServicesCard (Kanan Atas)
        //
        pnlServicesCard.BackColor = Color.White;
        pnlServicesCard.BorderStyle = BorderStyle.FixedSingle;
        pnlServicesCard.Dock = DockStyle.Fill;
        pnlServicesCard.Margin = new Padding(0, 0, 0, 6);
        pnlServicesCard.Padding = new Padding(12);
        pnlServicesCard.Name = "pnlServicesCard";

        lblServicesTitle.AutoSize = true;
        lblServicesTitle.Font = new Font("Segoe UI", 10F, FontStyle.Bold);
        lblServicesTitle.ForeColor = Color.FromArgb(36, 57, 46);
        lblServicesTitle.Location = new Point(0, 0);
        lblServicesTitle.Text = "Ringkasan Layanan";

        lblServicesSub.AutoSize = true;
        lblServicesSub.Font = new Font("Segoe UI", 8F);
        lblServicesSub.ForeColor = Color.FromArgb(128, 143, 134);
        lblServicesSub.Location = new Point(0, 19);
        lblServicesSub.Text = "Maks. 5 layanan tersedia";

        lblServicesCount.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        lblServicesCount.BackColor = Color.FromArgb(240, 246, 242);
        lblServicesCount.Font = new Font("Segoe UI", 8F, FontStyle.Bold);
        lblServicesCount.ForeColor = Color.FromArgb(48, 70, 58);
        lblServicesCount.Location = new Point(266, 6);
        lblServicesCount.Name = "lblServicesCount";
        lblServicesCount.Size = new Size(82, 24);
        lblServicesCount.Text = "0 layanan";
        lblServicesCount.TextAlign = ContentAlignment.MiddleCenter;

        pnlServicesHead.Controls.Add(lblServicesCount);
        pnlServicesHead.Controls.Add(lblServicesSub);
        pnlServicesHead.Controls.Add(lblServicesTitle);
        pnlServicesHead.Dock = DockStyle.Top;
        pnlServicesHead.Location = new Point(12, 12);
        pnlServicesHead.Name = "pnlServicesHead";
        pnlServicesHead.Size = new Size(348, 40);

        dgvServices.AllowUserToAddRows = false;
        dgvServices.AllowUserToDeleteRows = false;
        dgvServices.AllowUserToResizeRows = false;
        dgvServices.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill;
        dgvServices.BackgroundColor = Color.White;
        dgvServices.BorderStyle = BorderStyle.FixedSingle;
        dgvServices.ColumnHeadersHeight = 30;
        dgvServices.ColumnHeadersHeightSizeMode = DataGridViewColumnHeadersHeightSizeMode.DisableResizing;
        dgvServices.Dock = DockStyle.Fill;
        dgvServices.EnableHeadersVisualStyles = false;
        dgvServices.GridColor = Color.FromArgb(233, 239, 235);
        dgvServices.Location = new Point(12, 52);
        dgvServices.MultiSelect = false;
        dgvServices.Name = "dgvServices";
        dgvServices.ReadOnly = true;
        dgvServices.RowHeadersVisible = false;
        dgvServices.RowTemplate.Height = 28;
        dgvServices.SelectionMode = DataGridViewSelectionMode.FullRowSelect;

        lblServicesEmpty.Dock = DockStyle.Bottom;
        lblServicesEmpty.Font = new Font("Segoe UI", 8F);
        lblServicesEmpty.ForeColor = Color.FromArgb(128, 143, 134);
        lblServicesEmpty.Height = 22;
        lblServicesEmpty.Text = "Belum ada data layanan.";
        lblServicesEmpty.TextAlign = ContentAlignment.MiddleCenter;
        lblServicesEmpty.Visible = false;

        pnlServicesCard.Controls.Add(dgvServices);
        pnlServicesCard.Controls.Add(lblServicesEmpty);
        pnlServicesCard.Controls.Add(pnlServicesHead);

        //
        // pnlActivityCard (Kanan Bawah)
        //
        pnlActivityCard.BackColor = Color.White;
        pnlActivityCard.BorderStyle = BorderStyle.FixedSingle;
        pnlActivityCard.Dock = DockStyle.Fill;
        pnlActivityCard.Margin = new Padding(0, 6, 0, 0);
        pnlActivityCard.Padding = new Padding(12);
        pnlActivityCard.Name = "pnlActivityCard";

        lblActivityTitle.AutoSize = true;
        lblActivityTitle.Font = new Font("Segoe UI", 10F, FontStyle.Bold);
        lblActivityTitle.ForeColor = Color.FromArgb(36, 57, 46);
        lblActivityTitle.Location = new Point(0, 0);
        lblActivityTitle.Text = "Aktivitas Pesanan Terbaru";

        lblActivitySub.AutoSize = true;
        lblActivitySub.Font = new Font("Segoe UI", 8F);
        lblActivitySub.ForeColor = Color.FromArgb(128, 143, 134);
        lblActivitySub.Location = new Point(0, 19);
        lblActivitySub.Text = "Update operasional dari database";

        lblActivityBadge.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        lblActivityBadge.BackColor = Color.FromArgb(234, 247, 240);
        lblActivityBadge.Font = new Font("Segoe UI", 7.5F, FontStyle.Bold);
        lblActivityBadge.ForeColor = Color.FromArgb(22, 132, 91);
        lblActivityBadge.Location = new Point(296, 6);
        lblActivityBadge.Name = "lblActivityBadge";
        lblActivityBadge.Size = new Size(52, 22);
        lblActivityBadge.Text = "Live";
        lblActivityBadge.TextAlign = ContentAlignment.MiddleCenter;

        pnlActivityHead.Controls.Add(lblActivityBadge);
        pnlActivityHead.Controls.Add(lblActivitySub);
        pnlActivityHead.Controls.Add(lblActivityTitle);
        pnlActivityHead.Dock = DockStyle.Top;
        pnlActivityHead.Location = new Point(12, 12);
        pnlActivityHead.Name = "pnlActivityHead";
        pnlActivityHead.Size = new Size(348, 38);

        pnlActivityList.AutoScroll = true;
        pnlActivityList.Dock = DockStyle.Fill;
        pnlActivityList.Location = new Point(12, 50);
        pnlActivityList.Name = "pnlActivityList";

        pnlActivityCard.Controls.Add(pnlActivityList);
        pnlActivityCard.Controls.Add(pnlActivityHead);

        tlpRight.Controls.Add(pnlServicesCard, 0, 0);
        tlpRight.Controls.Add(pnlActivityCard, 0, 1);

        tlpBody.Controls.Add(pnlOrdersCard, 0, 0);
        tlpBody.Controls.Add(tlpRight, 1, 0);

        //
        // DashboardControl
        //
        AutoScaleDimensions = new SizeF(7F, 15F);
        AutoScaleMode = AutoScaleMode.Font;
        BackColor = Color.FromArgb(246, 248, 247);
        Controls.Add(tlpBody);
        Controls.Add(pnlBodySpacer);
        Controls.Add(tlpStats);
        Controls.Add(pnlToolbar);
        Font = new Font("Segoe UI", 9F);
        Name = "DashboardControl";
        Size = new Size(909, 584);

        pnlToolbar.ResumeLayout(false);
        tlpStats.ResumeLayout(false);
        cardTotalPesanan.ResumeLayout(false);
        cardTotalPelanggan.ResumeLayout(false);
        cardPendapatan.ResumeLayout(false);
        cardPerluDiproses.ResumeLayout(false);
        tlpBody.ResumeLayout(false);
        pnlOrdersCard.ResumeLayout(false);
        pnlOrdersHead.ResumeLayout(false);
        pnlOrdersHead.PerformLayout();
        ((System.ComponentModel.ISupportInitialize)dgvRecentOrders).EndInit();
        tlpRight.ResumeLayout(false);
        pnlServicesCard.ResumeLayout(false);
        pnlServicesHead.ResumeLayout(false);
        pnlServicesHead.PerformLayout();
        ((System.ComponentModel.ISupportInitialize)dgvServices).EndInit();
        pnlActivityCard.ResumeLayout(false);
        pnlActivityHead.ResumeLayout(false);
        pnlActivityHead.PerformLayout();
        ResumeLayout(false);
    }

    private static void SetupStatCard(
        Panel card,
        Panel accent,
        Label lblTitle,
        Label lblValue,
        Label lblFoot,
        string title,
        string value,
        string foot,
        Color accentColor,
        Padding margin)
    {
        card.BackColor = Color.White;
        card.BorderStyle = BorderStyle.FixedSingle;
        card.Dock = DockStyle.Fill;
        card.Margin = margin;

        accent.BackColor = accentColor;
        accent.Dock = DockStyle.Top;
        accent.Height = 4;

        lblTitle.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblTitle.AutoEllipsis = true;
        lblTitle.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        lblTitle.ForeColor = Color.FromArgb(101, 116, 107);
        lblTitle.Location = new Point(12, 14);
        lblTitle.Size = new Size(192, 18);
        lblTitle.Text = title;

        lblValue.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblValue.AutoEllipsis = true;
        lblValue.Font = new Font("Segoe UI", 14F, FontStyle.Bold);
        lblValue.ForeColor = Color.FromArgb(36, 57, 46);
        lblValue.Location = new Point(12, 36);
        lblValue.Size = new Size(192, 30);
        lblValue.Text = value;

        lblFoot.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblFoot.AutoEllipsis = true;
        lblFoot.Font = new Font("Segoe UI", 8F);
        lblFoot.ForeColor = accentColor;
        lblFoot.Location = new Point(12, 70);
        lblFoot.Size = new Size(192, 20);
        lblFoot.Text = foot;

        card.Controls.Add(lblFoot);
        card.Controls.Add(lblValue);
        card.Controls.Add(lblTitle);
        card.Controls.Add(accent);
    }
}
