namespace CeriaLaundry.Desktop.Models;

// DTO sesuai tabel `layanan` dan respons GET /api/layanan
public class Layanan
{
    public int Id { get; set; }
    public string Nama { get; set; } = string.Empty;
    public string Deskripsi { get; set; } = string.Empty;
    public int Harga { get; set; }
    public string Satuan { get; set; } = "kg";
    public int PerJumlah { get; set; } = 1;
    public int EstimasiHari { get; set; } = 1;
}
