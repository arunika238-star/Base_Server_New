namespace CeriaLaundry.Desktop.Models;

// DTO sesuai tabel `pelanggan` dan respons GET /api/pelanggan
public class Pelanggan
{
    public int Id { get; set; }
    public string Nama { get; set; } = string.Empty;
    public string Telepon { get; set; } = string.Empty;
    public string Alamat { get; set; } = string.Empty;
    public int JumlahPesanan { get; set; }
}
