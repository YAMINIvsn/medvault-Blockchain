🏥 MedVault – Secure Medical Records Management System
MedVault is a modern web application designed to securely store, manage, and share medical records between patients, doctors, and administrators. It integrates blockchain verification, AWS S3 cloud storage, and role-based access control to ensure data integrity, privacy, and seamless collaboration in healthcare.
________________________________________
🚀 Features
👩‍⚕️ For Patients
•	Upload and manage personal medical records securely.
•	View and download records from anywhere.
•	Grant or revoke access to doctors via secure QR codes.
•	Track access requests and activity logs.
🩺 For Doctors
•	Request access to patient records securely.
•	View authorized medical files instantly through blockchain-verified links.
•	Manage access history and approvals.
🧑‍💼 For Administrators
•	Manage users (patients and doctors).
•	View analytics on record uploads and access patterns.
•	Monitor blockchain verification logs.
________________________________________
🧠 System Architecture
Frontend (HTML, CSS, JS)
        |
        ↓
Backend (Node.js + Express)
        |
        ├── MongoDB (User & Record Data)
        ├── AWS S3 (Encrypted File Storage)
        ├── Blockchain (Record Verification Layer)
        └── JWT Auth + Role-Based Access
________________________________________
⚙️ Tech Stack
Layer	Technologies
Frontend	HTML5, CSS3, JavaScript (Vanilla)
Backend	Node.js, Express.js
Database	MongoDB (Mongoose ORM)
Storage	AWS S3 (v3 SDK)
Blockchain	Ethereum (Hardhat, Ethers.js)
Authentication	JWT (JSON Web Tokens)
Deployment	AWS Elastic Beanstalk (Backend), AWS S3 + CloudFront (Frontend)
Version Control	Git & GitHub
________________________________________
🌐 External APIs & Services
MedVault integrates with the following external services:
Service	Purpose
AWS S3	Secure file storage for encrypted medical records.
AWS SDK v3	Handling upload/download of files with presigned URLs.
MongoDB Atlas	Cloud database for user profiles, record metadata, and access logs.
JWT Auth API	Authentication and authorization of users.
Blockchain (Hardhat + Ethers)	Immutable verification of record ownership and integrity.
QR Code API (qrcode npm)	Generates patient QR codes for doctor access.
________________________________________
🗂️ Folder Structure
MedVault/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   ├── s3.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── recordsController.js
│   │   ├── accessController.js
│   │   ├── adminController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Record.js
│   │   ├── AccessRequest.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── records.routes.js
│   │   ├── access.routes.js
│   ├── blockchain/
│   │   ├── contracts/
│   │   ├── scripts/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── records.html
│   ├── doctor_dashboard.html
│   ├── admin.html
│   ├── scanQR.html
│   ├── patient-qr.html
│   └── assets/
│       ├── css/
│       └── js/
│
└── README.md
________________________________________
🧩 Key Functional Modules
Module	Description
Authentication	Secure signup/login for patients, doctors, and admins using JWT.
File Management	Uploads encrypted records to S3 and fetches via signed URLs.
Access Requests	Doctors request patient access; patients approve/deny.
Blockchain Verification	Hash of each file is stored on the blockchain for authenticity.
QR Code System	Patients can share QR codes to grant quick access to doctors.
________________________________________
🧪 Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/<your-username>/MedVault.git
cd MedVault
2️⃣ Backend Setup
cd backend
npm install
Create a .env file in the backend/ folder:
PORT=5000
MONGO_URI=<your-mongodb-uri>
JWT_SECRET=<your-secret-key>
AWS_BUCKET_NAME=<your-s3-bucket-name>
AWS_ACCESS_KEY_ID=<your-aws-access-key>
AWS_SECRET_ACCESS_KEY=<your-aws-secret-key>
AWS_REGION=<your-region>
Start the server:
npm start
3️⃣ Frontend Setup
Serve static files using VS Code Live Server or any HTTP server:
cd frontend
Then open index.html in your browser.
________________________________________
🔐 Security Highlights
•	AES-256 encryption for files before upload.
•	Time-limited AWS presigned URLs for access.
•	Role-based permissions (Patient / Doctor / Admin).
•	Blockchain-based verification of file authenticity.
________________________________________
☁️ Deployment Guide
•	Backend → AWS Elastic Beanstalk
•	Frontend → AWS S3 (Static Website Hosting) + CloudFront CDN
•	Environment Variables configured via AWS Console.
________________________________________
🧾 Future Enhancements
•	Integration with hospital EMR systems.
•	Real-time record updates via WebSockets.
•	AI-based medical record summarization.
•	Two-factor authentication (2FA).
•	Cross-border health data sharing compliance (HIPAA/GDPR).
________________________________________
🤝 Contributors
Role	Name / Responsibility
Project Lead	
Blockchain Module	[Contributor Name]
Backend Developer	[Contributor Name]
Frontend Developer	[Contributor Name]
Cloud & Deployment	[Contributor Name]
________________________________________
📄 License
This project is licensed under the MIT License – free to use and modify with attribution.
