

using System;

namespace Application.Dtos
{
    public class FamilyMemberDto
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string MemberFamilyFirstName { get; set; }
        public string MemberFamilyMiddleName { get; set; }
        public string MemberFamilyLastName { get; set; }
        public string Relationship { get; set; }
        public string ContactRole { get; set; }
        public string ContactPhone { get; set; }

        public bool HasValidContactDetails() =>
            string.IsNullOrWhiteSpace(ContactRole)
                ? string.IsNullOrWhiteSpace(ContactPhone)
                : (ContactRole is "Beneficiary" or "Emergency Contact") &&
                  !string.IsNullOrWhiteSpace(MemberFamilyFirstName) &&
                  !string.IsNullOrWhiteSpace(MemberFamilyLastName) &&
                  !string.IsNullOrWhiteSpace(ContactPhone);
    }
}