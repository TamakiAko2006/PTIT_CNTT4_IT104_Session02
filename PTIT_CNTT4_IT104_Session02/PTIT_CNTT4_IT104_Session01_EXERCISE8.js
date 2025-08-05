const user = {
  name: "John",
  age: 25,
  location: {
    city: "Hanoi",
    country: "Vietnam"
  },
  contact: {
    email: "john@example.com",
    phone: "0123456789"
  },
  job: {
    title: "Developer",
    company: "Tech Corp"
  }
};

function displayUserInfo(user) {
  const email = user.contact?.email || "unknown";
  const phone = user.contact?.phone || "unknown";
  const jobTitle = user.job?.title || "unknown";
  const company = user.job?.company || "unknown";

  return `${user.name} is ${user.age} years old, lives in ${user.location.city}, ${user.location.country}, works as ${user.job.title} at ${user.job.company} and can be contacted via ${user.contact.email} or ${user.contact.phone}.`;
}

displayUserInfo({ name: "Anna", age: 30, location: { city: "Da Nang", country: "Vietnam" } })
displayUserInfo({ name: "John", age: 25, location: { city: "Hanoi", country: "Vietnam" }, contact: { email: "john@example.com", phone: "0123456789" }, job: { title: "Developer", company: "Tech Corp" } })