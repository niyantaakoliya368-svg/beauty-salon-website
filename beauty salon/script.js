let bookings = [
    {
        name: "Rahul Patel",
        email: "rahul@gmail.com",
        phone: "9876543210",
        service: "Hair Cut"
    },
    {
        name: "Priya Shah",
        email: "priya@gmail.com",
        phone: "9876543211",
        service: "Facial"
    },
    {
        name: "Amit Kumar",
        email: "amit@gmail.com",
        phone: "9876543212",
        service: "Hair Color"
    },
    {
        name: "Neha Patel",
        email: "neha@gmail.com",
        phone: "9876543213",
        service: "Manicure"
    },
    {
        name: "Karan Mehta",
        email: "karan@gmail.com",
        phone: "9876543214",
        service: "Pedicure"
    }
];

localStorage.setItem("bookings", JSON.stringify(bookings));