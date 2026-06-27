function getDisplayName(user){
 const sampleUser = {
  id: 101,
  name: {
    first: "Muhammad",
    last: "Ali"
  },
  address: {
    city: "Lahore",
    country: "Pakistan"
  },
  contact: {
    email: "ali@example.com",
    phone: "+923001234567"
  },
  account: {
    status: "active",
    plan: "Premium"
  }
};

};
function getLocation(user){
      return `${user.name?.first} ${user.name?.last}`;


};
function ContactSummary(user){
      return `${user.city?.first} ${user.country?.last}`;

};
function isActive(user){
     return user.account?.status === "active";

};
function createProfileSummary(user){
 return {
    displayName: getDisplayName(user),
    location: getLocation(user),
    contact: getContactSummary(user),
    active: isAccountActive(user),
    plan: user.account?.plan
  };
}
const summary = createProfileSummary(sampleUser);
console.log(summary);


