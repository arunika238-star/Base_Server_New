namespace CeriaLaundry.Desktop.Models;

// DTO sesuai respons GET /api/pesanan (dan alias /api/cucian)
public class Pesanan
{
    public int Id { get; set; }
    public string Nota { get; set; } = string.Empty;
    public int PelangganId { get; set; }
    public int LayananId { get; set; }
    public double Jumlah { get; set; }
    public int HargaSatuan { get; set; }
    public int TotalHarga { get; set; }
    public string StatusCucian { get; set; } = "diterima";
    public string StatusBayar { get; set; } = "belum";
    public string TanggalMasuk { get; set; } = string.Empty;
    public int StafId { get; set; }
    public string MetodeLayanan { get; set; } = "antar_sendiri";
    public string AlamatAntar { get; set; } = string.Empty;
    public string JadwalJemput { get; set; } = string.Empty;
    public int BiayaAntar { get; set; }
    public string Catatan { get; set; } = string.Empty;
    public string WaktuBayar { get; set; } = "bayar_outlet";
    public Pelanggan? Pelanggan { get; set; }
    public Layanan? Layanan { get; set; }
    public StafRef? Staf { get; set; }

    // Properti bantu untuk ditampilkan langsung di DataGridView
    public string PelangganNama => Pelanggan?.Nama ?? "-";
    public string LayananNama => Layanan?.Nama ?? "-";
    public string JumlahDisplay => Layanan != null
        ? $"{Jumlah:0.##} {Layanan.Satuan}"
        : $"{Jumlah:0.##}";
    public string StatusBayarDisplay => PesananHelper.LabelStatusBayar(StatusBayar);
    public string StatusCucianDisplay => PesananHelper.LabelStatusCucian(StatusCucian);
}

public class StafRef
{
    public int Id { get; set; }
    public string Nama { get; set; } = string.Empty;
}

public class StatusOption
{
    public string Value { get; init; } = string.Empty;
    public string Label { get; init; } = string.Empty;

    public override string ToString() => Label;
}

public static class PesananHelper
{
    public static readonly StatusOption[] DaftarStatusCucian =
    {
        new() { Value = "diterima", Label = "Diterima" },
        new() { Value = "dicuci", Label = "Sedang Dicuci" },
        new() { Value = "disetrika", Label = "Disetrika" },
        new() { Value = "siap_diambil", Label = "Siap Diambil" },
        new() { Value = "selesai", Label = "Selesai" }
    };

    public static readonly StatusOption[] DaftarStatusBayar =
    {
        new() { Value = "belum", Label = "Belum Bayar" },
        new() { Value = "lunas", Label = "Lunas" }
    };

    public static string LabelStatusCucian(string? status)
    {
        return status switch
        {
            "diterima" => "Diterima",
            "dicuci" => "Sedang Dicuci",
            "disetrika" => "Disetrika",
            "siap_diambil" => "Siap Diambil",
            "selesai" => "Selesai",
            _ => status ?? "-"
        };
    }

    public static string LabelStatusBayar(string? status)
    {
        return status == "lunas" ? "Lunas" : "Belum Bayar";
    }

    public static string LabelMetodeLayanan(string? metode)
    {
        return metode switch
        {
            "pickup" => "Pick Up",
            "delivery" => "Delivery",
            "pickup_delivery" => "Antar-Jemput",
            _ => "Datang ke Outlet"
        };
    }

    public static string FormatTanggal(string? isoDate)
    {
        if (string.IsNullOrWhiteSpace(isoDate)) return "-";
        if (DateTimeOffset.TryParse(isoDate, out var dto))
        {
            var local = dto.ToLocalTime();
            return local.ToString("dd MMM yyyy", new System.Globalization.CultureInfo("id-ID"));
        }
        return isoDate;
    }
}
