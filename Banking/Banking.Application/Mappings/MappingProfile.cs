using AutoMapper;
using Banking.Application.DTOs;
using Banking.Infrastructure.Models;

namespace Banking.Application.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // User mappings
            CreateMap<User, UserDTO>().ReverseMap();
            CreateMap<User, LoginRequest>().ReverseMap();
            
            // Admin mappings
            CreateMap<Admin, AdminDTO>().ReverseMap();
            CreateMap<Admin, UpdateProfileDTO>().ReverseMap();
            
            // Staff mappings
            CreateMap<Staff, StaffDTO>().ReverseMap();
            CreateMap<Staff, UpdateProfileDTO>().ReverseMap();
            
            // Customer mappings
            CreateMap<Customer, CustomerDTO>().ReverseMap();
            CreateMap<Customer, RegisterDTO>().ReverseMap();
            
            // Account mappings
            CreateMap<Account, AccountDTO>().ReverseMap();
            CreateMap<Account, AccountNumberDTO>().ReverseMap();
            
            // Transaction mappings
            CreateMap<Transaction, TransactionHistoryDTO>().ReverseMap();
            CreateMap<TransactionHistory, TransactionHistoryDTO>().ReverseMap();
            CreateMap<Transaction, TransferinternalDTO>().ReverseMap();
            CreateMap<Transaction, TransferExternalDTO>().ReverseMap();
            
            // Saving mappings
            CreateMap<Saving, SavingDTO>().ReverseMap();
            CreateMap<Saving, ViewSavingDTO>().ReverseMap();
            CreateMap<Saving, ViewSavingWithWithdrawnDTO>().ReverseMap();
            
            // External mappings
            CreateMap<ExternalAccount, ExternalAccountDTO>().ReverseMap();
            CreateMap<ExternalBank, ExternalBankDTO>().ReverseMap();
            CreateMap<ExternalTransfer, TransferExternalDTO>().ReverseMap();
        }
    }
}






