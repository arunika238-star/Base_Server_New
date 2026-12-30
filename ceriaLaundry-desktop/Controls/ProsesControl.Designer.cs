namespace CeriaLaundry.Desktop.Controls;

partial class ProsesControl
{
    private System.ComponentModel.IContainer components = null!;

    // Toolbar atas
    private Panel pnlToolbar = null!;
    private Button btnRefresh = null!;
    private Label lblStatusInfo = null!;

    // Papan 4 kolom status (sesuai ProsesPage.tsx)
    private TableLayoutPanel tlpBoard = null!;

    private Panel colDiterima = null!;
    private Panel headDiterima = null!;
    private Panel dotDiterima = null!;
    private Label lblTitleDiterima = null!;
    private Label lblCountDiterima = null!;
    private Panel listDiterima = null!;

    private Panel colDicuci = null!;
    private Panel headDicuci = null!;
    private Panel dotDicuci = null!;
    private Label lblTitleDicuci = null!;
    private Label lblCountDicuci = null!;
    private Panel listDicuci = null!;

    private Panel colDisetrika = null!;
    private Panel headDisetrika = null!;
    private Panel dotDisetrika = null!;
    private Label lblTitleDisetrika = null!;
    private Label lblCountDisetrika = null!;
    private Panel listDisetrika = null!;

    private Panel colSiapDiambil = null!;
    private Panel headSiapDiambil = null!;
    private Panel dotSiapDiambil = null!;
    private Label lblTitleSiapDiambil = null!;
    private Label lblCountSiapDiambil = null!;
    private Panel listSiapDiambil = null!;

    // Catatan bawah (sesuai ProsesPage.tsx)
    private Panel pnlNoteSpacer = null!;
    private Panel pnlNote = null!;
    private Panel pnlNoteBar = null!;
    private Label lblNoteText = null!;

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
        lblStatusInfo = new Label();

        tlpBoard = new TableLayoutPanel();

        colDiterima = new Panel();
        headDiterima = new Panel();
        dotDiterima = new Panel();
        lblTitleDiterima = new Label();
        lblCountDiterima = new Label();
        listDiterima = new Panel();

        colDicuci = new Panel();
        headDicuci = new Panel();
        dotDicuci = new Panel();
        lblTitleDicuci = new Label();
        lblCountDicuci = new Label();
        listDicuci = new Panel();

        colDisetrika = new Panel();
        headDisetrika = new Panel();
        dotDisetrika = new Panel();
        lblTitleDisetrika = new Label();
        lblCountDisetrika = new Label();
        listDisetrika = new Panel();

        colSiapDiambil = new Panel();
        headSiapDiambil = new Panel();
        dotSiapDiambil = new Panel();
        lblTitleSiapDiambil = new Label();
        lblCountSiapDiambil = new Label();
        listSiapDiambil = new Panel();

        pnlNoteSpacer = new Panel();
        pnlNote = new Panel();
        pnlNoteBar = new Panel();
        lblNoteText = new Label();

        pnlToolbar.SuspendLayout();
        tlpBoard.SuspendLayout();
        colDiterima.SuspendLayout();
        headDiterima.SuspendLayout();
        colDicuci.SuspendLayout();
        headDicuci.SuspendLayout();
        colDisetrika.SuspendLayout();
        headDisetrika.SuspendLayout();
        colSiapDiambil.SuspendLayout();
        headSiapDiambil.SuspendLayout();
        pnlNote.SuspendLayout();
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

        lblStatusInfo.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblStatusInfo.AutoEllipsis = true;
        lblStatusInfo.Font = new Font("Segoe UI", 8.5F);
        lblStatusInfo.ForeColor = Color.FromArgb(101, 116, 107);
        lblStatusInfo.Location = new Point(136, 8);
        lblStatusInfo.Name = "lblStatusInfo";
        lblStatusInfo.Size = new Size(770, 20);
        lblStatusInfo.Text = "Silakan login dulu di panel kiri bawah untuk mengelola proses laundry.";

        pnlToolbar.Controls.Add(lblStatusInfo);
        pnlToolbar.Controls.Add(btnRefresh);
        pnlToolbar.Dock = DockStyle.Top;
        pnlToolbar.Location = new Point(0, 0);
        pnlToolbar.Name = "pnlToolbar";
        pnlToolbar.Size = new Size(909, 44);

        //
        // tlpBoard (4 kolom sama lebar)
        //
        tlpBoard.ColumnCount = 4;
        tlpBoard.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
        tlpBoard.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
        tlpBoard.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
        tlpBoard.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 25F));
        tlpBoard.RowCount = 1;
        tlpBoard.RowStyles.Add(new RowStyle(SizeType.Percent, 100F));
        tlpBoard.Dock = DockStyle.Fill;
        tlpBoard.Location = new Point(0, 44);
        tlpBoard.Name = "tlpBoard";
        tlpBoard.Size = new Size(909, 490);

        SetupColumn(
            colDiterima, headDiterima, dotDiterima, lblTitleDiterima, lblCountDiterima, listDiterima,
            "Diterima", Color.FromArgb(155, 169, 159), new Padding(0, 0, 6, 0)
        );
        SetupColumn(
            colDicuci, headDicuci, dotDicuci, lblTitleDicuci, lblCountDicuci, listDicuci,
            "Sedang Dicuci", Color.FromArgb(93, 143, 217), new Padding(3, 0, 3, 0)
        );
        SetupColumn(
            colDisetrika, headDisetrika, dotDisetrika, lblTitleDisetrika, lblCountDisetrika, listDisetrika,
            "Disetrika", Color.FromArgb(220, 163, 78), new Padding(3, 0, 3, 0)
        );
        SetupColumn(
            colSiapDiambil, headSiapDiambil, dotSiapDiambil, lblTitleSiapDiambil, lblCountSiapDiambil, listSiapDiambil,
            "Siap Diambil", Color.FromArgb(26, 155, 106), new Padding(6, 0, 0, 0)
        );

        tlpBoard.Controls.Add(colDiterima, 0, 0);
        tlpBoard.Controls.Add(colDicuci, 1, 0);
        tlpBoard.Controls.Add(colDisetrika, 2, 0);
        tlpBoard.Controls.Add(colSiapDiambil, 3, 0);

        //
        // pnlNoteSpacer & pnlNote
        //
        pnlNoteSpacer.Dock = DockStyle.Bottom;
        pnlNoteSpacer.Location = new Point(0, 534);
        pnlNoteSpacer.Name = "pnlNoteSpacer";
        pnlNoteSpacer.Size = new Size(909, 10);

        pnlNoteBar.BackColor = Color.FromArgb(22, 132, 91);
        pnlNoteBar.Dock = DockStyle.Left;
        pnlNoteBar.Width = 4;

        lblNoteText.AutoEllipsis = true;
        lblNoteText.Dock = DockStyle.Fill;
        lblNoteText.Font = new Font("Segoe UI", 8.5F, FontStyle.Bold);
        lblNoteText.ForeColor = Color.FromArgb(22, 132, 91);
        lblNoteText.Padding = new Padding(12, 0, 10, 0);
        lblNoteText.Text = "Pilih status pada kartu untuk memperbarui progres pengerjaan cucian langsung ke database SQLite.";
        lblNoteText.TextAlign = ContentAlignment.MiddleLeft;

        pnlNote.BackColor = Color.FromArgb(245, 251, 247);
        pnlNote.BorderStyle = BorderStyle.FixedSingle;
        pnlNote.Controls.Add(lblNoteText);
        pnlNote.Controls.Add(pnlNoteBar);
        pnlNote.Dock = DockStyle.Bottom;
        pnlNote.Location = new Point(0, 544);
        pnlNote.Name = "pnlNote";
        pnlNote.Size = new Size(909, 40);

        //
        // ProsesControl
        //
        AutoScaleDimensions = new SizeF(7F, 15F);
        AutoScaleMode = AutoScaleMode.Font;
        BackColor = Color.FromArgb(246, 248, 247);
        Controls.Add(tlpBoard);
        Controls.Add(pnlNoteSpacer);
        Controls.Add(pnlNote);
        Controls.Add(pnlToolbar);
        Font = new Font("Segoe UI", 9F);
        Name = "ProsesControl";
        Size = new Size(909, 584);

        pnlToolbar.ResumeLayout(false);
        tlpBoard.ResumeLayout(false);
        colDiterima.ResumeLayout(false);
        headDiterima.ResumeLayout(false);
        colDicuci.ResumeLayout(false);
        headDicuci.ResumeLayout(false);
        colDisetrika.ResumeLayout(false);
        headDisetrika.ResumeLayout(false);
        colSiapDiambil.ResumeLayout(false);
        headSiapDiambil.ResumeLayout(false);
        pnlNote.ResumeLayout(false);
        ResumeLayout(false);
    }

    private static void SetupColumn(
        Panel column,
        Panel header,
        Panel dot,
        Label lblTitle,
        Label lblCount,
        Panel listPanel,
        string title,
        Color dotColor,
        Padding margin)
    {
        column.BackColor = Color.FromArgb(238, 243, 239);
        column.BorderStyle = BorderStyle.FixedSingle;
        column.Dock = DockStyle.Fill;
        column.Margin = margin;
        column.Padding = new Padding(9);

        dot.Location = new Point(2, 10);
        dot.Size = new Size(10, 10);
        dot.BackColor = Color.Transparent;
        dot.Paint += (_, e) =>
        {
            e.Graphics.SmoothingMode = System.Drawing.Drawing2D.SmoothingMode.AntiAlias;
            using var brush = new SolidBrush(dotColor);
            e.Graphics.FillEllipse(brush, 0, 0, 9, 9);
        };

        lblTitle.Anchor = AnchorStyles.Top | AnchorStyles.Left | AnchorStyles.Right;
        lblTitle.AutoEllipsis = true;
        lblTitle.Font = new Font("Segoe UI", 9F, FontStyle.Bold);
        lblTitle.ForeColor = Color.FromArgb(36, 57, 46);
        lblTitle.Location = new Point(18, 6);
        lblTitle.Size = new Size(134, 20);
        lblTitle.Text = title;

        lblCount.Anchor = AnchorStyles.Top | AnchorStyles.Right;
        lblCount.BackColor = Color.White;
        lblCount.Font = new Font("Segoe UI", 8F, FontStyle.Bold);
        lblCount.ForeColor = Color.FromArgb(80, 96, 87);
        lblCount.Location = new Point(160, 4);
        lblCount.Size = new Size(34, 22);
        lblCount.Text = "0";
        lblCount.TextAlign = ContentAlignment.MiddleCenter;

        header.Controls.Add(lblCount);
        header.Controls.Add(lblTitle);
        header.Controls.Add(dot);
        header.Dock = DockStyle.Top;
        header.Height = 34;

        listPanel.AutoScroll = true;
        listPanel.BackColor = Color.FromArgb(238, 243, 239);
        listPanel.Dock = DockStyle.Fill;

        column.Controls.Add(listPanel);
        column.Controls.Add(header);
    }
}
