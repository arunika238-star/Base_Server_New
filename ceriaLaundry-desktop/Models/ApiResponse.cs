namespace CeriaLaundry.Desktop.Models;

// Kelas pembungkus (wrapper) sesuai format respons Express.js Laundry Ceria:
// { "success": true, "message": "...", "data": ... }
public class ApiResponse<T>
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public T? Data { get; set; }
    public string? Error { get; set; }
}
