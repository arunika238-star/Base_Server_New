namespace CeriaLaundry.Desktop.Models;

// DTO akun staf/owner sesuai respons POST /api/auth/login
public class Staf
{
    public int Id { get; set; }
    public string Nama { get; set; } = string.Empty;
    public string Username { get; set; } = string.Empty;
    public string Role { get; set; } = "staf";
    public bool Aktif { get; set; } = true;
}

public class LoginResponse
{
    public string Token { get; set; } = string.Empty;
    public Staf? Staf { get; set; }
}
