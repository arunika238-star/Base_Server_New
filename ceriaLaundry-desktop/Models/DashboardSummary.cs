namespace CeriaLaundry.Desktop.Models;

// DTO sesuai respons GET /api/dashboard (base_server/src/models/dashboardModel.js)
public class DashboardSummary
{
    public int TotalPesanan { get; set; }
    public int TotalPelanggan { get; set; }
    public int TotalLayanan { get; set; }
    public int TotalPendapatan { get; set; }
    public int TotalBelumBayar { get; set; }
    public int TransaksiLunas { get; set; }
    public int PerluDiproses { get; set; }
    public int PesananSelesai { get; set; }
    public List<PendapatanBulanan> PendapatanBulanan { get; set; } = new();
    public List<Pesanan> PesananTerbaru { get; set; } = new();
}

public class PendapatanBulanan
{
    public string Bulan { get; set; } = string.Empty;
    public int Total { get; set; }
}
