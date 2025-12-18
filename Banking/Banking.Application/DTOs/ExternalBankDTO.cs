using System.ComponentModel.DataAnnotations;

namespace Banking.Application.DTOs
{
    public class ExternalBankDTO
    {
        public int BankId { get; set; }
        
        [Required]
        [StringLength(100)]
        public string BankName { get; set; } = string.Empty;
        
        [Required]
        [StringLength(20)]
        public string BankCode { get; set; } = string.Empty;
        
        [StringLength(200)]
        public string? BankAddress { get; set; }
        
        [StringLength(20)]
        public string? BankPhone { get; set; }
        
        public bool IsActive { get; set; } = true;
    }
}





