using System.Drawing.Drawing2D;
using System.Drawing.Printing;
using System.Net.Http.Json;
using System.Text.Json;
using CeriaLaundry.Desktop.Models;

namespace CeriaLaundry.Desktop.Controls;

public partial class LaporanControl : UserControl
{
    private static readonly string[] BulanLabels =
    {
        "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
        "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
    };

    private HttpClient? _httpClient;
    private JsonSerializerOptions? _jsonOptions;
    private bool _isLoggedIn;
    private bool _isLoading;
    private bool _isExporting;
    private string? _lastSummaryJson;

    // Data laporan terakhir dari GET /api/dashboard
    private DashboardSummary? _summary;
    private string _tahunLaporan = DateTime.Now.Year.ToString();
    private int[] _monthlyTotals = new int[12];
    private int _maxMonthly = 100000;

    // Area batang grafik untuk deteksi hover tooltip
    private readonly RectangleF[] _barRects = new RectangleF[12];
    private int _hoveredBarIndex = -1;

    // Event agar MainForm memperbarui indikator status API di header
    public event Action<bool>? ApiConnectionChanged;

    // Panel dengan DoubleBuffered agar grafik batang halus tanpa berkedip
    private sealed class BufferedChartPanel : Panel
    {
        public BufferedChartPanel()
        {
            DoubleBuffered = true;
            ResizeRedraw = true;
        }
    }

    public LaporanControl()
    {
        InitializeComponent();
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
        lblStatusInfo.Text = isLoggedIn
            ? "Pantau performa transaksi dan pendapatan Laundry Ceria."
            : "Silakan login dulu di panel kiri bawah untuk melihat laporan pendapatan.";
    }

    public void ClearData()
    {
        _summary = null;
        _lastSummaryJson = null;
        _tahunLaporan = DateTime.Now.Year.ToString();
        _monthlyTotals = new int[12];
        _maxMonthly = 100000;
        _hoveredBarIndex = -1;

        lblStatPendapatanValue.Text = "Rp 0";
        lblStatPesananValue.Text = "0";
        lblStatLunasValue.Text = "0";
        lblStatRataValue.Text = "Rp 0";

        lblChartYear.Text = _tahunLaporan;
        lblDiterimaValue.Text = "Rp 0";
        lblBelumBayarValue.Text = "Rp 0";
        lblSelesaiValue.Text = "0";
        lblSelesaiNote.Text = "Dari total 0 pesanan";

        pnlChartCanvas.Invalidate();
    }

    // Mengambil data ringkasan laporan dari GET /api/dashboard (sama seperti LaporanPage.tsx)
    public async Task LoadDataAsync(bool isAutoRefresh = false)
    {
        if (_httpClient == null || _jsonOptions == null || _isLoading) return;
        if (isAutoRefresh && _isExporting) return;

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

            var response = await _httpClient.GetAsync("dashboard");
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
                    $"Gagal Memuat Laporan ({(int)response.StatusCode})",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Warning
                );
                return;
            }

            var result = await response.Content
                .ReadFromJsonAsync<ApiResponse<DashboardSummary>>(_jsonOptions);

            if (result?.Data != null)
            {
                var summaryJson = JsonSerializer.Serialize(result.Data, _jsonOptions);
                if (!isAutoRefresh || summaryJson != _lastSummaryJson)
                {
                    _lastSummaryJson = summaryJson;
                    BindSummary(result.Data, isAutoRefresh);
                }
            }

            lblStatusInfo.Text = "Data laporan berhasil dimuat dari server.";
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

    private void BindSummary(DashboardSummary summary, bool preserveHover = false)
    {
        _summary = summary;

        int income = summary.TotalPendapatan;
        int unpaidTotal = summary.TotalBelumBayar;
        int completedCount = summary.PesananSelesai;
        int totalOrders = summary.TotalPesanan;
        int paidCount = summary.TransaksiLunas;
        int averageOrder = paidCount > 0
            ? (int)Math.Round((double)income / paidCount)
            : 0;

        // 4 Kartu statistik (sama dengan LaporanPage.tsx)
        lblStatPendapatanValue.Text = $"Rp {income:N0}";
        lblStatPesananValue.Text = totalOrders.ToString("N0");
        lblStatLunasValue.Text = paidCount.ToString("N0");
        lblStatRataValue.Text = $"Rp {averageOrder:N0}";

        // Panel Ringkasan kanan (sama dengan LaporanPage.tsx)
        lblDiterimaValue.Text = $"Rp {income:N0}";
        lblBelumBayarValue.Text = $"Rp {unpaidTotal:N0}";
        lblSelesaiValue.Text = completedCount.ToString("N0");
        lblSelesaiNote.Text = $"Dari total {totalOrders:N0} pesanan";

        // Tentukan tahun aktif dari pendapatanBulanan terbaru (fallback ke tahun berjalan)
        var years = summary.PendapatanBulanan
            .Select(m => m.Bulan.Length >= 4 ? m.Bulan[..4] : string.Empty)
            .Where(y => y.Length == 4 && y.All(char.IsDigit))
            .OrderBy(y => y)
            .ToList();

        _tahunLaporan = years.Count > 0
            ? years[^1]
            : DateTime.Now.Year.ToString();
        lblChartYear.Text = _tahunLaporan;

        // Agregasi total pendapatan lunas per bulan (1..12) pada tahun aktif
        _monthlyTotals = new int[12];
        for (int i = 0; i < 12; i++)
        {
            string bulanKey = $"{_tahunLaporan}-{i + 1:D2}";
            _monthlyTotals[i] = summary.PendapatanBulanan
                .Where(m => m.Bulan == bulanKey)
                .Sum(m => m.Total);
        }

        _maxMonthly = Math.Max(_monthlyTotals.Max(), 100000);
        if (!preserveHover)
        {
            _hoveredBarIndex = -1;
        }
        pnlChartCanvas.Invalidate();
    }

    // ==================== GRAFIK BATANG PENDAPATAN BULANAN ====================

    private void pnlChartCanvas_Paint(object? sender, PaintEventArgs e)
    {
        var g = e.Graphics;
        g.SmoothingMode = SmoothingMode.AntiAlias;
        g.Clear(Color.White);

        int width = pnlChartCanvas.ClientSize.Width;
        int height = pnlChartCanvas.ClientSize.Height;
        if (width < 120 || height < 100) return;

        const float padLeft = 52F;
        const float padRight = 14F;
        const float padTop = 18F;
        const float padBottom = 32F;

        float plotWidth = width - padLeft - padRight;
        float plotHeight = height - padTop - padBottom;
        if (plotWidth <= 20 || plotHeight <= 20) return;

        using var axisFont = new Font("Segoe UI", 7.5F);
        using var monthFont = new Font("Segoe UI", 8F, FontStyle.Bold);
        using var labelBrush = new SolidBrush(Color.FromArgb(128, 143, 134));
        using var monthBrush = new SolidBrush(Color.FromArgb(80, 96, 87));
        using var gridPen = new Pen(Color.FromArgb(233, 239, 235), 1F);
        using var barBrush = new SolidBrush(Color.FromArgb(22, 132, 91));
        using var barHoverBrush = new SolidBrush(Color.FromArgb(14, 112, 76));
        using var barEmptyBrush = new SolidBrush(Color.FromArgb(226, 235, 230));
        using var sfRight = new StringFormat
        {
            Alignment = StringAlignment.Far,
            LineAlignment = StringAlignment.Center
        };
        using var sfCenter = new StringFormat
        {
            Alignment = StringAlignment.Center,
            LineAlignment = StringAlignment.Near
        };

        // 5 garis horizontal & label sumbu Y (100%, 75%, 50%, 25%, 0) sesuai LaporanPage.tsx
        double[] steps = { 1.0, 0.75, 0.5, 0.25, 0.0 };
        foreach (double ratio in steps)
        {
            float y = padTop + (float)((1.0 - ratio) * plotHeight);
            g.DrawLine(gridPen, padLeft, y, padLeft + plotWidth, y);

            string yLabel = ratio == 0.0
                ? "0"
                : $"{Math.Round((_maxMonthly * ratio) / 1000.0):N0}k";
            var yRect = new RectangleF(0, y - 9F, padLeft - 8F, 18F);
            g.DrawString(yLabel, axisFont, labelBrush, yRect, sfRight);
        }

        // 12 batang bulan Jan..Des
        float slotWidth = plotWidth / 12F;
        float barWidth = Math.Min(30F, Math.Max(10F, slotWidth * 0.58F));

        for (int i = 0; i < 12; i++)
        {
            int total = _monthlyTotals[i];
            float heightPct = total > 0
                ? Math.Max(0.08F, (float)total / _maxMonthly)
                : 0.04F;
            float barHeight = plotHeight * heightPct;
            float x = padLeft + i * slotWidth + (slotWidth - barWidth) / 2F;
            float y = padTop + plotHeight - barHeight;

            var rect = new RectangleF(x, y, barWidth, barHeight);
            _barRects[i] = rect;

            Brush activeBrush = total > 0
                ? (i == _hoveredBarIndex ? barHoverBrush : barBrush)
                : barEmptyBrush;

            g.FillRectangle(activeBrush, rect);

            // Label bulan di bawah sumbu X
            var mRect = new RectangleF(padLeft + i * slotWidth, padTop + plotHeight + 8F, slotWidth, 20F);
            g.DrawString(BulanLabels[i], monthFont, monthBrush, mRect, sfCenter);
        }

        // Jika belum ada transaksi lunas sama sekali di tahun ini, tampilkan catatan ringan
        if (_isLoggedIn && _monthlyTotals.Sum() == 0)
        {
            using var infoFont = new Font("Segoe UI", 8.5F);
            using var infoBrush = new SolidBrush(Color.FromArgb(148, 163, 155));
            var infoRect = new RectangleF(padLeft, padTop, plotWidth, plotHeight - 16F);
            using var sfMid = new StringFormat
            {
                Alignment = StringAlignment.Center,
                LineAlignment = StringAlignment.Center
            };
            g.DrawString(
                $"Belum ada pendapatan lunas pada tahun {_tahunLaporan}.",
                infoFont,
                infoBrush,
                infoRect,
                sfMid
            );
        }
    }

    private void pnlChartCanvas_MouseMove(object? sender, MouseEventArgs e)
    {
        int found = -1;
        for (int i = 0; i < 12; i++)
        {
            var r = _barRects[i];
            // Area hit-test sedikit dipertinggi ke atas agar mudah disentuh meski batang pendek
            var hitRect = new RectangleF(r.X, Math.Min(r.Y, r.Bottom - 28F), r.Width, Math.Max(r.Height, 28F));
            if (hitRect.Contains(e.Location))
            {
                found = i;
                break;
            }
        }

        if (found != _hoveredBarIndex)
        {
            _hoveredBarIndex = found;
            pnlChartCanvas.Invalidate();

            if (found >= 0)
            {
                chartToolTip.SetToolTip(
                    pnlChartCanvas,
                    $"{BulanLabels[found]} {_tahunLaporan}: Rp {_monthlyTotals[found]:N0}"
                );
            }
            else
            {
                chartToolTip.SetToolTip(pnlChartCanvas, string.Empty);
            }
        }
    }

    private void pnlChartCanvas_MouseLeave(object? sender, EventArgs e)
    {
        if (_hoveredBarIndex != -1)
        {
            _hoveredBarIndex = -1;
            chartToolTip.SetToolTip(pnlChartCanvas, string.Empty);
            pnlChartCanvas.Invalidate();
        }
    }

    // ==================== EKSPOR / CETAK LAPORAN (SETARA window.print()) ====================

    private void btnExport_Click(object? sender, EventArgs e)
    {
        if (!_isLoggedIn || _summary == null)
        {
            MessageBox.Show(
                "Silakan login dan muat data laporan terlebih dahulu sebelum mengekspor.",
                "Data Belum Tersedia",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information
            );
            return;
        }

        using var printDoc = new PrintDocument();
        printDoc.DocumentName = $"Laporan Laundry Ceria {_tahunLaporan}";
        printDoc.PrintPage += PrintReportPage;

        using var preview = new PrintPreviewDialog
        {
            Document = printDoc,
            Width = 900,
            Height = 680,
            StartPosition = FormStartPosition.CenterParent,
            Text = "Pratinjau Ekspor Laporan (bisa pilih Microsoft Print to PDF)"
        };

        _isExporting = true;
        try
        {
            preview.ShowDialog(FindForm());
        }
        finally
        {
            _isExporting = false;
        }
    }

    private void PrintReportPage(object sender, PrintPageEventArgs e)
    {
        var g = e.Graphics;
        if (g == null || _summary == null) return;

        float left = e.MarginBounds.Left;
        float top = e.MarginBounds.Top;
        float y = top;

        int income = _summary.TotalPendapatan;
        int unpaid = _summary.TotalBelumBayar;
        int paidCount = _summary.TransaksiLunas;
        int totalOrders = _summary.TotalPesanan;
        int completed = _summary.PesananSelesai;
        int average = paidCount > 0 ? (int)Math.Round((double)income / paidCount) : 0;

        using var titleFont = new Font("Segoe UI", 16F, FontStyle.Bold);
        using var subFont = new Font("Segoe UI", 9.5F);
        using var headingFont = new Font("Segoe UI", 11F, FontStyle.Bold);
        using var bodyFont = new Font("Segoe UI", 9.5F);
        using var greenBrush = new SolidBrush(Color.FromArgb(22, 132, 91));
        using var darkBrush = new SolidBrush(Color.FromArgb(36, 57, 46));
        using var mutedBrush = new SolidBrush(Color.FromArgb(101, 116, 107));
        using var linePen = new Pen(Color.FromArgb(215, 226, 219), 1F);

        g.DrawString("Laundry Ceria — Laporan & Pendapatan", titleFont, greenBrush, left, y);
        y += 32;
        g.DrawString(
            $"Tahun Laporan: {_tahunLaporan}   |   Dicetak: {DateTime.Now:dd MMM yyyy HH:mm}",
            subFont, mutedBrush, left, y
        );
        y += 28;
        g.DrawLine(linePen, left, y, e.MarginBounds.Right, y);
        y += 18;

        g.DrawString("Ringkasan Transaksi", headingFont, darkBrush, left, y);
        y += 26;
        g.DrawString($"Total Pendapatan (Lunas): Rp {income:N0}", bodyFont, darkBrush, left, y); y += 22;
        g.DrawString($"Belum Dibayar: Rp {unpaid:N0}", bodyFont, darkBrush, left, y); y += 22;
        g.DrawString($"Total Pesanan: {totalOrders:N0}", bodyFont, darkBrush, left, y); y += 22;
        g.DrawString($"Transaksi Lunas: {paidCount:N0}", bodyFont, darkBrush, left, y); y += 22;
        g.DrawString($"Pesanan Selesai: {completed:N0} dari {totalOrders:N0} pesanan", bodyFont, darkBrush, left, y); y += 22;
        g.DrawString($"Rata-rata Transaksi Lunas: Rp {average:N0}", bodyFont, darkBrush, left, y); y += 30;

        g.DrawLine(linePen, left, y, e.MarginBounds.Right, y);
        y += 18;

        g.DrawString($"Pendapatan Lunas Bulanan ({_tahunLaporan})", headingFont, darkBrush, left, y);
        y += 26;

        for (int i = 0; i < 12; i++)
        {
            g.DrawString($"{BulanLabels[i]} {_tahunLaporan}", bodyFont, darkBrush, left, y);
            g.DrawString($"Rp {_monthlyTotals[i]:N0}", bodyFont, darkBrush, left + 160, y);
            y += 20;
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
