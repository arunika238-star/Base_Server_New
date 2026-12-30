namespace CeriaLaundry.Desktop.Controls;

partial class PembayaranControl
{
    private System.ComponentModel.IContainer components = null!;

    // 3 Kartu ringkasan atas (selaras dengan PembayaranPage.tsx)
    private TableLayoutPanel tlpStats = null!;
    private Panel cardTotal = null!;
    private Panel accentTotal = null!;
    private Label lblStatTotalTitle = null!;
    private Label lblStatTotalValue = null!;
    private Label lblStatTotalFoot = null!;

    private Panel cardBelum = null!;
    private Panel accentBelum = null!;
    private Label lblStatBelumTitle = null!;
    private Label lblStatBelumValue = null!;
    private Label lblStatBelumFoot = null!;

    private Panel cardLunas = null!;
    private Panel accentLunas = null!;
    private Label lblStatLunasTitle = null!;
    private Label lblStatLunasValue = null!;
    private Label lblStatLunasFoot = null!;

    private Panel pnlStatsSpacer = null!;

    // Area utama split: kiri daftar pesanan, kanan detail & Tandai Lunas
    private Panel pnlBody = null!;
    private Panel pnlLeft = null!;
    private Panel pnlToolbar = null!;
    private Button btnRefresh = null!;
    private ComboBox cmbFilterBayar = null!;
    private Label lblCount = null!;
    private TextBox txtCari = null!;
    private Panel pnlSearchSpacer = null!;
    private DataGridView dgvPembayaran = null!;

    private Panel pnlRight = null!;
    private GroupBox grpDetail = null!;
    private Label lblDetailBadge = null!;
    private Label lblDetailNota = null!;
    private Label lblDetailPelanggan = null!;
    private Label lblDetailLayanan = null!;
    private Label lblDetailMetode = null!;
    private Label lblDetailStatusCucian = null!;
    private Label lblDetailExtra = null!;
    private Panel pnlTotalBox = null!;
    private Label lblTotalCaption = null!;
    private Label lblDetailTotal = null!;
    private Button btnTandaiLunas = null!;
    private Label lblActionHint = null!;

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
        tlpStats = new TableLayoutPanel();
        cardTotal = new Panel();
        accentTotal = new Panel();
        lblStatTotalTitle = new Label();
        lblStatTotalValue = new Label();
        lblStatTotalFoot = new Label();

        cardBelum = new Panel();
        accentBelum = new Panel();
        lblStatBelumTitle = new Label();
        lblStatBelumValue = new Label();
        lblStatBelumFoot = new Label();

        cardLunas = new Panel();
        accentLunas = new Panel();
        lblStatLunasTitle = new Label();
        lblStatLunasValue = new Label();
        lblStatLunasFoot = new Label();

        pnlStatsSpacer = new Panel();

        pnlBody = new Panel();
        pnlLeft = new Panel();
        pnlToolbar = new Panel();
        btnRefresh = new Button();
        cmbFilterBayar = new ComboBox();
        lblCount = new Label();
        txtCari = new TextBox();
        pnlSearchSpacer = new Panel();
        dgvPembayaran = new DataGridView();

        pnlRight = new Panel();
        grpDetail = new GroupBox();
        lblDetailBadge = new Label();
        lblDetailNota = new Label();
        lblDetailPelanggan = new Label();
        lblDetailLayanan = new Label();
        lblDetailMetode = new Label();
        lblDetailStatusCucian = new Label();
        lblDetailExtra = new Label();
        pnlTotalBox = new Panel();
        lblTotalCaption = new Label();
        lblDetailTotal = new Label();
        btnTandaiLunas = new Button();
        lblActionHint = new Label();

        tlpStats.SuspendLayout();
        cardTotal.SuspendLayout();
        cardBelum.SuspendLayout();
        cardLunas.SuspendLayout();
        pnlBody.SuspendLayout();
        pnlLeft.SuspendLayout();
        pnlToolbar.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)dgvPembayaran).BeginInit();
        pnlRight.SuspendLayout();
        grpDetail.SuspendLayout();
        pnlTotalBox.SuspendLayout();
        SuspendLayout();

        //
        // tlpStats (3 kartu ringkasan)
        //
        tlpStats.ColumnCount = 3;
        tlpStats.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 33.33F));
        tlpStats.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 33.33F));
        tlpStats.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 33.34F));
        tlpStats.Dock = DockStyle.Top;
        tlpStats.Height = 86;
        tlpStats.Location = new Point(0, 0);
        tlpStats.Name = "tlpStats";
        tlpStats.RowCount = 1;
        tlpStats.RowStyles.Add(new RowStyle(SizeType.Percent, 100F));

        SetupStatCard(
            cardTotal, accentTotal, lblStatTotalTitle, lblStatTotalValue, lblStatTotalFoot,
            "TOTAL TRANSAKSI", "0", "Semua pesanan tercatat",
            Color.FromArgb(22, 132, 91), new Padding(0, 0, 6, 0)
        );
        SetupStatCard(
            cardBelum, accentBelum, lblStatBelumTitle, lblStatBelumValue, lblStatBelumFoot,
            "MENUNGGU PEMBAYARAN", "0", "Transaksi belum lunas",
            Color.FromArgb(217, 130, 43), new Padding(3, 0, 3, 0)
        );
        SetupStatCard(
            cardLunas, accentLunas, lblStatLunasTitle, lblStatLunasValue, lblStatLunasFoot,
            "PEMBAYARAN DITERIMA", "0", "Transaksi selesai bayar",
            Color.FromArgb(37, 99, 235), new Padding(6, 0, 0, 0)
        );

        tlpStats.Controls.Add(cardTotal, 0, 0);
        tlpStats.Controls.Add(cardBelum, 1, 0);
        tlpStats.Controls.Add(cardLunas, 2, 0);

        //
        // pnlStatsSpacer
        //
        pnlStatsSpacer.Dock = DockStyle.Top;
        pnlStatsSpacer.Height = 14;
        pnlStatsSpacer.Name = "pnlStatsSpacer";

        //
        // pnlToolbar (Refresh + Filter status bayar + Counter)
        //
        btnRefresh.BackColor = Color.FromArgb(22, 132, 91);
        btnRefresh.Cursor = Cursors.Hand;
        btnRefresh.FlatAppearance.BorderSize = 0;
        btnRefresh.FlatStyle = FlatStyle.Flat;
        btnRefresh.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnRefresh.ForeColor = Color.White;
        btnRefresh.Location = new Point(0, 0);
        btnRefresh.Name = "btnRefresh";
        btnRefresh.Size = new Size(118, 32);
        btnRefresh.TabIndex = 0;
        btnRefresh.Text = "Refresh Data";
        btnRefresh.UseVisualStyleBackColor = false;
        btnRefresh.Click += btnRefresh_Click;

        cmbFilterBayar.DropDownStyle = ComboBoxStyle.DropDownList;
        cmbFilterBayar.Font = new Font("Segoe UI", 9F);
        cmbFilterBayar.Location = new Point(128, 4);
        cmbFilterBayar.Name = "cmbFilterBayar";
        cmbFilterBayar.Size = new Size(146, 23);
        cmbFilterBayar.TabIndex = 1;
        cmbFilterBayar.SelectedIndexChanged += cmbFilterBayar_SelectedIndexChanged;

        lblCount.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        lblCount.Font = new Font("Segoe UI", 8.5F);
        lblCount.ForeColor = Color.FromArgb(101, 116, 107);
        lblCount.Location = new Point(394, 8);
        lblCount.Name = "lblCount";
        lblCount.Size = new Size(128, 18);
        lblCount.Text = "Perlu login";
        lblCount.TextAlign = ContentAlignment.MiddleRight;

        pnlToolbar.Controls.Add(lblCount);
        pnlToolbar.Controls.Add(cmbFilterBayar);
        pnlToolbar.Controls.Add(btnRefresh);
        pnlToolbar.Dock = DockStyle.Top;
        pnlToolbar.Location = new Point(0, 0);
        pnlToolbar.Name = "pnlToolbar";
        pnlToolbar.Size = new Size(524, 38);

        //
        // txtCari
        //
        txtCari.Dock = DockStyle.Top;
        txtCari.Font = new Font("Segoe UI", 9F);
        txtCari.Name = "txtCari";
        txtCari.PlaceholderText = "Cari nota, nama pelanggan, atau layanan...";
        txtCari.TabIndex = 2;
        txtCari.TextChanged += txtCari_TextChanged;

        pnlSearchSpacer.Dock = DockStyle.Top;
        pnlSearchSpacer.Height = 8;
        pnlSearchSpacer.Name = "pnlSearchSpacer";

        //
        // dgvPembayaran
        //
        dgvPembayaran.AllowUserToAddRows = false;
        dgvPembayaran.AllowUserToDeleteRows = false;
        dgvPembayaran.AllowUserToResizeRows = false;
        dgvPembayaran.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill;
        dgvPembayaran.BackgroundColor = Color.White;
        dgvPembayaran.BorderStyle = BorderStyle.FixedSingle;
        dgvPembayaran.ColumnHeadersHeight = 36;
        dgvPembayaran.ColumnHeadersHeightSizeMode = DataGridViewColumnHeadersHeightSizeMode.DisableResizing;
        dgvPembayaran.Dock = DockStyle.Fill;
        dgvPembayaran.EnableHeadersVisualStyles = false;
        dgvPembayaran.GridColor = Color.FromArgb(233, 239, 235);
        dgvPembayaran.MultiSelect = false;
        dgvPembayaran.Name = "dgvPembayaran";
        dgvPembayaran.ReadOnly = true;
        dgvPembayaran.RowHeadersVisible = false;
        dgvPembayaran.RowTemplate.Height = 32;
        dgvPembayaran.SelectionMode = DataGridViewSelectionMode.FullRowSelect;
        dgvPembayaran.TabIndex = 3;
        dgvPembayaran.CellClick += dgvPembayaran_CellClick;
        dgvPembayaran.CellFormatting += dgvPembayaran_CellFormatting;

        //
        // pnlLeft
        //
        pnlLeft.Controls.Add(dgvPembayaran);
        pnlLeft.Controls.Add(pnlSearchSpacer);
        pnlLeft.Controls.Add(txtCari);
        pnlLeft.Controls.Add(pnlToolbar);
        pnlLeft.Dock = DockStyle.Fill;
        pnlLeft.Location = new Point(0, 0);
        pnlLeft.Name = "pnlLeft";
        pnlLeft.Size = new Size(524, 484);

        //
        // grpDetail (Kanan: detail pesanan + tombol Tandai Lunas)
        //
        grpDetail.BackColor = Color.White;
        grpDetail.Controls.Add(lblActionHint);
        grpDetail.Controls.Add(btnTandaiLunas);
        grpDetail.Controls.Add(pnlTotalBox);
        grpDetail.Controls.Add(lblDetailExtra);
        grpDetail.Controls.Add(lblDetailStatusCucian);
        grpDetail.Controls.Add(lblDetailMetode);
        grpDetail.Controls.Add(lblDetailLayanan);
        grpDetail.Controls.Add(lblDetailPelanggan);
        grpDetail.Controls.Add(lblDetailNota);
        grpDetail.Controls.Add(lblDetailBadge);
        grpDetail.Dock = DockStyle.Fill;
        grpDetail.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        grpDetail.ForeColor = Color.FromArgb(36, 57, 46);
        grpDetail.Location = new Point(14, 0);
        grpDetail.Name = "grpDetail";
        grpDetail.Padding = new Padding(14);
        grpDetail.Size = new Size(371, 484);
        grpDetail.Text = "Detail Pembayaran";

        lblDetailBadge.BackColor = Color.FromArgb(240, 244, 242);
        lblDetailBadge.Font = new Font("Segoe UI", 8F, FontStyle.Bold);
        lblDetailBadge.ForeColor = Color.FromArgb(101, 116, 107);
        lblDetailBadge.Location = new Point(16, 28);
        lblDetailBadge.Name = "lblDetailBadge";
        lblDetailBadge.Size = new Size(124, 24);
        lblDetailBadge.Text = "-";
        lblDetailBadge.TextAlign = ContentAlignment.MiddleCenter;

        lblDetailNota.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblDetailNota.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        lblDetailNota.ForeColor = Color.FromArgb(22, 132, 91);
        lblDetailNota.Location = new Point(16, 62);
        lblDetailNota.Name = "lblDetailNota";
        lblDetailNota.Size = new Size(338, 22);
        lblDetailNota.Text = "Nota: -";

        lblDetailPelanggan.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblDetailPelanggan.Font = new Font("Segoe UI", 9F);
        lblDetailPelanggan.ForeColor = Color.FromArgb(36, 57, 46);
        lblDetailPelanggan.Location = new Point(16, 88);
        lblDetailPelanggan.Name = "lblDetailPelanggan";
        lblDetailPelanggan.Size = new Size(338, 22);
        lblDetailPelanggan.Text = "Pelanggan: -";

        lblDetailLayanan.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblDetailLayanan.Font = new Font("Segoe UI", 9F);
        lblDetailLayanan.ForeColor = Color.FromArgb(80, 96, 87);
        lblDetailLayanan.Location = new Point(16, 112);
        lblDetailLayanan.Name = "lblDetailLayanan";
        lblDetailLayanan.Size = new Size(338, 22);
        lblDetailLayanan.Text = "Layanan: -";

        lblDetailMetode.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblDetailMetode.Font = new Font("Segoe UI", 8.5F);
        lblDetailMetode.ForeColor = Color.FromArgb(101, 116, 107);
        lblDetailMetode.Location = new Point(16, 136);
        lblDetailMetode.Name = "lblDetailMetode";
        lblDetailMetode.Size = new Size(338, 20);
        lblDetailMetode.Text = "Metode: -  ·  Pembayaran: -";

        lblDetailStatusCucian.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblDetailStatusCucian.Font = new Font("Segoe UI", 8.5F);
        lblDetailStatusCucian.ForeColor = Color.FromArgb(101, 116, 107);
        lblDetailStatusCucian.Location = new Point(16, 158);
        lblDetailStatusCucian.Name = "lblDetailStatusCucian";
        lblDetailStatusCucian.Size = new Size(338, 20);
        lblDetailStatusCucian.Text = "Proses Cucian: -  ·  Kasir: -";

        lblDetailExtra.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblDetailExtra.Font = new Font("Segoe UI", 8.5F);
        lblDetailExtra.ForeColor = Color.FromArgb(128, 143, 134);
        lblDetailExtra.Location = new Point(16, 184);
        lblDetailExtra.Name = "lblDetailExtra";
        lblDetailExtra.Size = new Size(338, 42);
        lblDetailExtra.Text = "Info tambahan: -";

        //
        // pnlTotalBox
        //
        pnlTotalBox.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        pnlTotalBox.BackColor = Color.FromArgb(234, 247, 240);
        pnlTotalBox.Controls.Add(lblDetailTotal);
        pnlTotalBox.Controls.Add(lblTotalCaption);
        pnlTotalBox.Location = new Point(16, 238);
        pnlTotalBox.Name = "pnlTotalBox";
        pnlTotalBox.Size = new Size(338, 66);

        lblTotalCaption.AutoSize = true;
        lblTotalCaption.Font = new Font("Segoe UI", 7.5F, FontStyle.Bold);
        lblTotalCaption.ForeColor = Color.FromArgb(14, 112, 76);
        lblTotalCaption.Location = new Point(14, 10);
        lblTotalCaption.Name = "lblTotalCaption";
        lblTotalCaption.Text = "TOTAL TAGIHAN";

        lblDetailTotal.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblDetailTotal.Font = new Font("Segoe UI", 16F, FontStyle.Bold);
        lblDetailTotal.ForeColor = Color.FromArgb(22, 132, 91);
        lblDetailTotal.Location = new Point(12, 28);
        lblDetailTotal.Name = "lblDetailTotal";
        lblDetailTotal.Size = new Size(314, 30);
        lblDetailTotal.Text = "Rp 0";

        //
        // btnTandaiLunas
        //
        btnTandaiLunas.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        btnTandaiLunas.BackColor = Color.FromArgb(196, 210, 202);
        btnTandaiLunas.Cursor = Cursors.Hand;
        btnTandaiLunas.Enabled = false;
        btnTandaiLunas.FlatAppearance.BorderSize = 0;
        btnTandaiLunas.FlatStyle = FlatStyle.Flat;
        btnTandaiLunas.Font = new Font("Segoe UI", 9.5F, FontStyle.Bold);
        btnTandaiLunas.ForeColor = Color.White;
        btnTandaiLunas.Location = new Point(16, 320);
        btnTandaiLunas.Name = "btnTandaiLunas";
        btnTandaiLunas.Size = new Size(338, 40);
        btnTandaiLunas.TabIndex = 4;
        btnTandaiLunas.Text = "Tandai Lunas";
        btnTandaiLunas.UseVisualStyleBackColor = false;
        btnTandaiLunas.Click += btnTandaiLunas_Click;

        //
        // lblActionHint
        //
        lblActionHint.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblActionHint.Font = new Font("Segoe UI", 8F);
        lblActionHint.ForeColor = Color.FromArgb(128, 143, 134);
        lblActionHint.Location = new Point(16, 370);
        lblActionHint.Name = "lblActionHint";
        lblActionHint.Size = new Size(338, 48);
        lblActionHint.Text =
            "Silakan login terlebih dahulu sebagai Staf atau Owner di panel kiri bawah " +
            "untuk memantau dan mengonfirmasi pembayaran.";

        //
        // pnlRight
        //
        pnlRight.Controls.Add(grpDetail);
        pnlRight.Dock = DockStyle.Right;
        pnlRight.Location = new Point(524, 0);
        pnlRight.Name = "pnlRight";
        pnlRight.Padding = new Padding(14, 0, 0, 0);
        pnlRight.Size = new Size(385, 484);

        //
        // pnlBody
        //
        pnlBody.Controls.Add(pnlLeft);
        pnlBody.Controls.Add(pnlRight);
        pnlBody.Dock = DockStyle.Fill;
        pnlBody.Location = new Point(0, 100);
        pnlBody.Name = "pnlBody";
        pnlBody.Size = new Size(909, 484);

        //
        // PembayaranControl
        //
        AutoScaleDimensions = new SizeF(7F, 15F);
        AutoScaleMode = AutoScaleMode.Font;
        BackColor = Color.FromArgb(246, 248, 247);
        Controls.Add(pnlBody);
        Controls.Add(pnlStatsSpacer);
        Controls.Add(tlpStats);
        Font = new Font("Segoe UI", 9F);
        Name = "PembayaranControl";
        Size = new Size(909, 584);

        tlpStats.ResumeLayout(false);
        cardTotal.ResumeLayout(false);
        cardBelum.ResumeLayout(false);
        cardLunas.ResumeLayout(false);
        pnlBody.ResumeLayout(false);
        pnlLeft.ResumeLayout(false);
        pnlLeft.PerformLayout();
        pnlToolbar.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)dgvPembayaran).EndInit();
        pnlRight.ResumeLayout(false);
        grpDetail.ResumeLayout(false);
        pnlTotalBox.ResumeLayout(false);
        pnlTotalBox.PerformLayout();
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
        accent.Dock = DockStyle.Left;
        accent.Width = 4;

        lblTitle.AutoEllipsis = true;
        lblTitle.Font = new Font("Segoe UI", 7.5F, FontStyle.Bold);
        lblTitle.ForeColor = Color.FromArgb(128, 143, 134);
        lblTitle.Location = new Point(16, 12);
        lblTitle.Size = new Size(260, 16);
        lblTitle.Text = title;

        lblValue.AutoEllipsis = true;
        lblValue.Font = new Font("Segoe UI", 17F, FontStyle.Bold);
        lblValue.ForeColor = Color.FromArgb(36, 57, 46);
        lblValue.Location = new Point(14, 28);
        lblValue.Size = new Size(260, 30);
        lblValue.Text = value;

        lblFoot.AutoEllipsis = true;
        lblFoot.Font = new Font("Segoe UI", 8F);
        lblFoot.ForeColor = Color.FromArgb(101, 116, 107);
        lblFoot.Location = new Point(16, 60);
        lblFoot.Size = new Size(260, 16);
        lblFoot.Text = foot;

        card.Controls.Add(lblFoot);
        card.Controls.Add(lblValue);
        card.Controls.Add(lblTitle);
        card.Controls.Add(accent);
    }
}
