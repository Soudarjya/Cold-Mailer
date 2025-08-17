import nodemailer from "nodemailer";
import path from "path";

export async function POST(req) {
    try {
        const { to, subject, message } = await req.json();
   

        // transporter config
        const transporter = nodemailer.createTransport({
            service: "gmail", // or "outlook", "yahoo"
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        // email options
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to, // string or array
            subject,
            text: message,
            attachments: [
                {
                    filename: 'resume.pdf',
                    path:'./public/Soudarjya_Resume.pdf', // path to your resume file
                },
            ]
        };

        await transporter.sendMail(mailOptions);

        return new Response(JSON.stringify({ success: true }), { status: 200 });
    } catch (error) {
        console.error("Error sending email:", error);
        return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
    }
}
