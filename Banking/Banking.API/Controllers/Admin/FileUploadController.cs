using Microsoft.AspNetCore.Mvc;
using System.IO;

namespace Banking.API.Controllers.Admin
{
    [Route("api/[controller]")]
    [ApiController]
    public class FileUploadController : ControllerBase
    {
        private readonly IWebHostEnvironment _environment;

        public FileUploadController(IWebHostEnvironment environment)
        {
            _environment = environment;
        }

        [HttpPost("upload-photo")]
        public async Task<IActionResult> UploadPhoto(IFormFile file)
        {
            try
            {
                if (file == null || file.Length == 0)
                    return BadRequest("No file uploaded");

                // Kiểm tra định dạng file
                var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
                var fileExtension = Path.GetExtension(file.FileName).ToLowerInvariant();
                
                if (!allowedExtensions.Contains(fileExtension))
                    return BadRequest("Invalid file format. Only JPG, JPEG, PNG, GIF are allowed");

                // Kiểm tra kích thước file (max 5MB)
                if (file.Length > 5 * 1024 * 1024)
                    return BadRequest("File size too large. Maximum 5MB allowed");

                // Tạo tên file unique với extension đầy đủ
                var fileName = $"{Guid.NewGuid()}{fileExtension}";
                var uploadsFolder = Path.Combine(_environment.WebRootPath, "uploads", "photos");
                
                // Tạo thư mục nếu chưa có
                if (!Directory.Exists(uploadsFolder))
                    Directory.CreateDirectory(uploadsFolder);

                var filePath = Path.Combine(uploadsFolder, fileName);

                // Lưu file
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                // Trả về URL đầy đủ với domain
                var photoUrl = $"https://localhost:7253/uploads/photos/{fileName}";
                
                return Ok(new { 
                    success = true, 
                    photoUrl = photoUrl,
                    fileName = fileName,
                    message = "Photo uploaded successfully" 
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { 
                    success = false, 
                    message = "Error uploading photo: " + ex.Message 
                });
            }
        }

        [HttpDelete("delete-photo")]
        public IActionResult DeletePhoto(string photoUrl)
        {
            try
            {
                if (string.IsNullOrEmpty(photoUrl))
                    return BadRequest("Photo URL is required");

                // Lấy đường dẫn file từ URL
                var fileName = Path.GetFileName(photoUrl);
                var filePath = Path.Combine(_environment.WebRootPath, "uploads", "photos", fileName);

                if (System.IO.File.Exists(filePath))
                {
                    System.IO.File.Delete(filePath);
                    return Ok(new { success = true, message = "Photo deleted successfully" });
                }

                return NotFound("Photo not found");
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { 
                    success = false, 
                    message = "Error deleting photo: " + ex.Message 
                });
            }
        }
    }
}
