namespace CeriaLaundry.Desktop.Controls;

partial class LaporanControl
{
    private System.ComponentModel.IContainer components = null!;

    // Toolbar atas
    private Panel pnlToolbar = null!;
    private Button btnRefresh = null!;
    private Button btnExport = null!;
    private Label lblStatusInfo = null!;

    // 4 Kartu statistik (baris atas)
    private TableLayoutPanel tlpStats = null!;
    private Panel cardPendapatan = null!;
    private Panel accentPendapatan = null!;
    private Label lblStatPendapatanTitle = null!;
    private Label lblStatPendapatanValue = null!;
    private Label lblStatPendapatanFoot = null!;

    private Panel cardTotalPesanan = null!;
    private Panel accentTotalPesanan = null!;
    private Label lblStatPesananTitle = null!;
    private Label lblStatPesananValue = null!;
    private Label lblStatPesananFoot = null!;

    private Panel cardTransaksiLunas = null!;
    private Panel accentTransaksiLunas = null!;
    private Label lblStatLunasTitle = null!;
    private Label lblStatLunasValue = null!;
    private Label lblStatLunasFoot = null!;

    private Panel cardRataRata = null!;
    private Panel accentRataRata = null!;
    private Label lblStatRataTitle = null!;
    private Label lblStatRataValue = null!;
    private Label lblStatRataFoot = null!;

    // Area utama 2 kolom (kiri: Grafik Pendapatan, kanan: Ringkasan)
    private Panel pnlBodySpacer = null!;
    private TableLayoutPanel tlpBody = null!;

    // Kiri: Grafik Pendapatan Bulanan
    private Panel pnlChartCard = null!;
    private Panel pnlChartHead = null!;
    private Label lblChartTitle = null!;
    private Label lblChartSub = null!;
    private Label lblChartYear = null!;
    private BufferedChartPanel pnlChartCanvas = null!;

    // Kanan: Ringkasan Performa Transaksi
    private Panel pnlSummaryCard = null!;
    private Panel pnlSummaryHead = null!;
    private Label lblSummaryTitle = null!;
    private Label lblSummarySub = null!;
    private Panel pnlSummaryBody = null!;

    private Panel boxDiterima = null!;
    private Label lblDiterimaLabel = null!;
    private Label lblDiterimaValue = null!;
    private Label lblDiterimaNote = null!;
    private Panel spacerSummary1 = null!;

    private Panel boxBelumBayar = null!;
    private Label lblBelumBayarLabel = null!;
    private Label lblBelumBayarValue = null!;
    private Label lblBelumBayarNote = null!;
    private Panel spacerSummary2 = null!;

    private Panel boxSelesai = null!;
    private Label lblSelesaiLabel = null!;
    private Label lblSelesaiValue = null!;
    private Label lblSelesaiNote = null!;

    private ToolTip chartToolTip = null!;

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
        components = new System.ComponentModel.Container();
        chartToolTip = new ToolTip(components);

        pnlToolbar = new Panel();
        btnRefresh = new Button();
        btnExport = new Button();
        lblStatusInfo = new Label();

        tlpStats = new TableLayoutPanel();
        cardPendapatan = new Panel();
        accentPendapatan = new Panel();
        lblStatPendapatanTitle = new Label();
        lblStatPendapatanValue = new Label();
        lblStatPendapatanFoot = new Label();

        cardTotalPesanan = new Panel();
        accentTotalPesanan = new Panel();
        lblStatPesananTitle = new Label();
        lblStatPesananValue = new Label();
        lblStatPesananFoot = new Label();

        cardTransaksiLunas = new Panel();
        accentTransaksiLunas = new Panel();
        lblStatLunasTitle = new Label();
        lblStatLunasValue = new Label();
        lblStatLunasFoot = new Label();

        cardRataRata = new Panel();
        accentRataRata = new Panel();
        lblStatRataTitle = new Label();
        lblStatRataValue = new Label();
        lblStatRataFoot = new Label();

        pnlBodySpacer = new Panel();
        tlpBody = new TableLayoutPanel();

        pnlChartCard = new Panel();
        pnlChartHead = new Panel();
        lblChartTitle = new Label();
        lblChartSub = new Label();
        lblChartYear = new Label();
        pnlChartCanvas = new BufferedChartPanel();

        pnlSummaryCard = new Panel();
        pnlSummaryHead = new Panel();
        lblSummaryTitle = new Label();
        lblSummarySub = new Label();
        pnlSummaryBody = new Panel();

        boxDiterima = new Panel();
        lblDiterimaLabel = new Label();
        lblDiterimaValue = new Label();
        lblDiterimaNote = new Label();
        spacerSummary1 = new Panel();

        boxBelumBayar = new Panel();
        lblBelumBayarLabel = new Label();
        lblBelumBayarValue = new Label();
        lblBelumBayarNote = new Label();
        spacerSummary2 = new Panel();

        boxSelesai = new Panel();
        lblSelesaiLabel = new Label();
        lblSelesaiValue = new Label();
        lblSelesaiNote = new Label();

        pnlToolbar.SuspendLayout();
        tlpStats.SuspendLayout();
        cardPendapatan.SuspendLayout();
        cardTotalPesanan.SuspendLayout();
        cardTransaksiLunas.SuspendLayout();
        cardRataRata.SuspendLayout();
        tlpBody.SuspendLayout();
        pnlChartCard.SuspendLayout();
        pnlChartHead.SuspendLayout();
        pnlSummaryCard.SuspendLayout();
        pnlSummaryHead.SuspendLayout();
        pnlSummaryBody.SuspendLayout();
        boxDiterima.SuspendLayout();
        boxBelumBayar.SuspendLayout();
        boxSelesai.SuspendLayout();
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

        btnExport.BackColor = Color.White;
        btnExport.Cursor = Cursors.Hand;
        btnExport.FlatAppearance.BorderColor = Color.FromArgb(215, 226, 219);
        btnExport.FlatStyle = FlatStyle.Flat;
        btnExport.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        btnExport.ForeColor = Color.FromArgb(48, 70, 58);
        btnExport.Location = new Point(130, 2);
        btnExport.Name = "btnExport";
        btnExport.Size = new Size(140, 32);
        btnExport.TabIndex = 1;
        btnExport.Text = "Ekspor Laporan";
        btnExport.UseVisualStyleBackColor = false;
        btnExport.Click += btnExport_Click;

        lblStatusInfo.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblStatusInfo.AutoEllipsis = true;
        lblStatusInfo.Font = new Font("Segoe UI", 8.5F);
        lblStatusInfo.ForeColor = Color.FromArgb(101, 116, 107);
        lblStatusInfo.Location = new Point(282, 8);
        lblStatusInfo.Name = "lblStatusInfo";
        lblStatusInfo.Size = new Size(624, 20);
        lblStatusInfo.Text = "Silakan login dulu di panel kiri bawah untuk melihat laporan pendapatan.";

        pnlToolbar.Controls.Add(lblStatusInfo);
        pnlToolbar.Controls.Add(btnExport);
        pnlToolbar.Controls.Add(btnRefresh);
        pnlToolbar.Dock = DockStyle.Top;
        pnlToolbar.Location = new Point(0, 0);
        pnlToolbar.Name = "pnlToolbar";
        pnlToolbar.Size = new Size(909, 44);

        //
        // tlpStats (4 kartu statistik sesuai LaporanPage.tsx)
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
            cardPendapatan, accentPendapatan,
            lblStatPendapatanTitle, lblStatPendapatanValue, lblStatPendapatanFoot,
            "Total Pendapatan", "Rp 0", "Lunas · tercatat di SQLite",
            Color.FromArgb(22, 132, 91), new Padding(0, 0, 6, 0)
        );
        SetupStatCard(
            cardTotalPesanan, accentTotalPesanan,
            lblStatPesananTitle, lblStatPesananValue, lblStatPesananFoot,
            "Total Pesanan", "0", "Semua · transaksi masuk",
            Color.FromArgb(37, 99, 235), new Padding(4, 0, 4, 0)
        );
        SetupStatCard(
            cardTransaksiLunas, accentTransaksiLunas,
            lblStatLunasTitle, lblStatLunasValue, lblStatLunasFoot,
            "Transaksi Lunas", "0", "Terbayar · pesanan lunas",
            Color.FromArgb(217, 119, 6), new Padding(4, 0, 4, 0)
        );
        SetupStatCard(
            cardRataRata, accentRataRata,
            lblStatRataTitle, lblStatRataValue, lblStatRataFoot,
            "Rata-rata Transaksi", "Rp 0", "per pesanan lunas",
            Color.FromArgb(124, 58, 237), new Padding(6, 0, 0, 0)
        );

        tlpStats.Controls.Add(cardPendapatan, 0, 0);
        tlpStats.Controls.Add(cardTotalPesanan, 1, 0);
        tlpStats.Controls.Add(cardTransaksiLunas, 2, 0);
        tlpStats.Controls.Add(cardRataRata, 3, 0);

        //
        // pnlBodySpacer
        //
        pnlBodySpacer.Dock = DockStyle.Top;
        pnlBodySpacer.Location = new Point(0, 148);
        pnlBodySpacer.Name = "pnlBodySpacer";
        pnlBodySpacer.Size = new Size(909, 12);

        //
        // tlpBody (2 kolom: Kiri Grafik Pendapatan, Kanan Ringkasan)
        //
        tlpBody.ColumnCount = 2;
        tlpBody.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 63F));
        tlpBody.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 37F));
        tlpBody.RowCount = 1;
        tlpBody.RowStyles.Add(new RowStyle(SizeType.Percent, 100F));
        tlpBody.Dock = DockStyle.Fill;
        tlpBody.Location = new Point(0, 160);
        tlpBody.Name = "tlpBody";
        tlpBody.Size = new Size(909, 424);

        //
        // pnlChartCard (Kiri)
        //
        pnlChartCard.BackColor = Color.White;
        pnlChartCard.BorderStyle = BorderStyle.FixedSingle;
        pnlChartCard.Dock = DockStyle.Fill;
        pnlChartCard.Margin = new Padding(0, 0, 7, 0);
        pnlChartCard.Padding = new Padding(14);
        pnlChartCard.Name = "pnlChartCard";

        lblChartTitle.AutoSize = true;
        lblChartTitle.Font = new Font("Segoe UI", 10.5F, FontStyle.Bold);
        lblChartTitle.ForeColor = Color.FromArgb(36, 57, 46);
        lblChartTitle.Location = new Point(0, 0);
        lblChartTitle.Text = "Grafik Pendapatan";

        lblChartSub.AutoSize = true;
        lblChartSub.Font = new Font("Segoe UI", 8F);
        lblChartSub.ForeColor = Color.FromArgb(128, 143, 134);
        lblChartSub.Location = new Point(0, 20);
        lblChartSub.Text = "Tren pendapatan lunas per bulan";

        lblChartYear.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        lblChartYear.BackColor = Color.FromArgb(240, 246, 242);
        lblChartYear.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        lblChartYear.ForeColor = Color.FromArgb(48, 70, 58);
        lblChartYear.Location = new Point(468, 4);
        lblChartYear.Name = "lblChartYear";
        lblChartYear.Size = new Size(66, 26);
        lblChartYear.Text = DateTime.Now.Year.ToString();
        lblChartYear.TextAlign = ContentAlignment.MiddleCenter;

        pnlChartHead.Controls.Add(lblChartYear);
        pnlChartHead.Controls.Add(lblChartSub);
        pnlChartHead.Controls.Add(lblChartTitle);
        pnlChartHead.Dock = DockStyle.Top;
        pnlChartHead.Location = new Point(14, 14);
        pnlChartHead.Name = "pnlChartHead";
        pnlChartHead.Size = new Size(536, 46);

        pnlChartCanvas.BackColor = Color.White;
        pnlChartCanvas.Dock = DockStyle.Fill;
        pnlChartCanvas.Location = new Point(14, 60);
        pnlChartCanvas.Name = "pnlChartCanvas";
        pnlChartCanvas.Paint += pnlChartCanvas_Paint;
        pnlChartCanvas.MouseMove += pnlChartCanvas_MouseMove;
        pnlChartCanvas.MouseLeave += pnlChartCanvas_MouseLeave;
        pnlChartCanvas.Resize += (_, _) => pnlChartCanvas.Invalidate();

        pnlChartCard.Controls.Add(pnlChartCanvas);
        pnlChartCard.Controls.Add(pnlChartHead);

        //
        // pnlSummaryCard (Kanan)
        //
        pnlSummaryCard.BackColor = Color.White;
        pnlSummaryCard.BorderStyle = BorderStyle.FixedSingle;
        pnlSummaryCard.Dock = DockStyle.Fill;
        pnlSummaryCard.Margin = new Padding(7, 0, 0, 0);
        pnlSummaryCard.Padding = new Padding(14);
        pnlSummaryCard.Name = "pnlSummaryCard";

        lblSummaryTitle.AutoSize = true;
        lblSummaryTitle.Font = new Font("Segoe UI", 10.5F, FontStyle.Bold);
        lblSummaryTitle.ForeColor = Color.FromArgb(36, 57, 46);
        lblSummaryTitle.Location = new Point(0, 0);
        lblSummaryTitle.Text = "Ringkasan";

        lblSummarySub.AutoSize = true;
        lblSummarySub.Font = new Font("Segoe UI", 8F);
        lblSummarySub.ForeColor = Color.FromArgb(128, 143, 134);
        lblSummarySub.Location = new Point(0, 20);
        lblSummarySub.Text = "Performa transaksi";

        pnlSummaryHead.Controls.Add(lblSummarySub);
        pnlSummaryHead.Controls.Add(lblSummaryTitle);
        pnlSummaryHead.Dock = DockStyle.Top;
        pnlSummaryHead.Location = new Point(14, 14);
        pnlSummaryHead.Name = "pnlSummaryHead";
        pnlSummaryHead.Size = new Size(300, 46);

        SetupSummaryBox(
            boxDiterima, lblDiterimaLabel, lblDiterimaValue, lblDiterimaNote,
            "Pendapatan diterima", "Rp 0", "Akumulasi pembayaran lunas",
            Color.FromArgb(22, 132, 91), Color.FromArgb(245, 251, 248)
        );
        SetupSummaryBox(
            boxBelumBayar, lblBelumBayarLabel, lblBelumBayarValue, lblBelumBayarNote,
            "Belum dibayar", "Rp 0", "Menunggu konfirmasi pembayaran",
            Color.FromArgb(201, 74, 74), Color.FromArgb(255, 246, 246)
        );
        SetupSummaryBox(
            boxSelesai, lblSelesaiLabel, lblSelesaiValue, lblSelesaiNote,
            "Pesanan selesai", "0", "Dari total 0 pesanan",
            Color.FromArgb(37, 99, 235), Color.FromArgb(244, 248, 255)
        );

        spacerSummary1.BackColor = Color.White;
        spacerSummary1.Dock = DockStyle.Top;
        spacerSummary1.Height = 12;

        spacerSummary2.BackColor = Color.White;
        spacerSummary2.Dock = DockStyle.Top;
        spacerSummary2.Height = 12;

        pnlSummaryBody.AutoScroll = true;
        pnlSummaryBody.Controls.Add(boxSelesai);
        pnlSummaryBody.Controls.Add(spacerSummary2);
        pnlSummaryBody.Controls.Add(boxBelumBayar);
        pnlSummaryBody.Controls.Add(spacerSummary1);
        pnlSummaryBody.Controls.Add(boxDiterima);
        pnlSummaryBody.Dock = DockStyle.Fill;
        pnlSummaryBody.Location = new Point(14, 60);
        pnlSummaryBody.Name = "pnlSummaryBody";

        pnlSummaryCard.Controls.Add(pnlSummaryBody);
        pnlSummaryCard.Controls.Add(pnlSummaryHead);

        tlpBody.Controls.Add(pnlChartCard, 0, 0);
        tlpBody.Controls.Add(pnlSummaryCard, 1, 0);

        //
        // LaporanControl
        //
        AutoScaleDimensions = new SizeF(7F, 15F);
        AutoScaleMode = AutoScaleMode.Font;
        BackColor = Color.FromArgb(246, 248, 247);
        Controls.Add(tlpBody);
        Controls.Add(pnlBodySpacer);
        Controls.Add(tlpStats);
        Controls.Add(pnlToolbar);
        Font = new Font("Segoe UI", 9F);
        Name = "LaporanControl";
        Size = new Size(909, 584);

        pnlToolbar.ResumeLayout(false);
        tlpStats.ResumeLayout(false);
        cardPendapatan.ResumeLayout(false);
        cardTotalPesanan.ResumeLayout(false);
        cardTransaksiLunas.ResumeLayout(false);
        cardRataRata.ResumeLayout(false);
        tlpBody.ResumeLayout(false);
        pnlChartCard.ResumeLayout(false);
        pnlChartHead.ResumeLayout(false);
        pnlChartHead.PerformLayout();
        pnlSummaryCard.ResumeLayout(false);
        pnlSummaryHead.ResumeLayout(false);
        pnlSummaryHead.PerformLayout();
        pnlSummaryBody.ResumeLayout(false);
        boxDiterima.ResumeLayout(false);
        boxBelumBayar.ResumeLayout(false);
        boxSelesai.ResumeLayout(false);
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

    private static void SetupSummaryBox(
        Panel box,
        Label lblLabel,
        Label lblValue,
        Label lblNote,
        string label,
        string value,
        string note,
        Color valueColor,
        Color bgColor)
    {
        box.BackColor = bgColor;
        box.BorderStyle = BorderStyle.FixedSingle;
        box.Dock = DockStyle.Top;
        box.Height = 96;
        box.Padding = new Padding(14, 12, 14, 12);

        lblLabel.AutoEllipsis = true;
        lblLabel.Dock = DockStyle.Top;
        lblLabel.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        lblLabel.ForeColor = Color.FromArgb(80, 96, 87);
        lblLabel.Height = 20;
        lblLabel.Text = label;

        lblValue.AutoEllipsis = true;
        lblValue.Dock = DockStyle.Top;
        lblValue.Font = new Font("Segoe UI", 15F, FontStyle.Bold);
        lblValue.ForeColor = valueColor;
        lblValue.Height = 34;
        lblValue.Text = value;

        lblNote.AutoEllipsis = true;
        lblNote.Dock = DockStyle.Top;
        lblNote.Font = new Font("Segoe UI", 8F);
        lblNote.ForeColor = Color.FromArgb(128, 143, 134);
        lblNote.Height = 18;
        lblNote.Text = note;

        box.Controls.Add(lblNote);
        box.Controls.Add(lblValue);
        box.Controls.Add(lblLabel);
    }
}
