"use client";


const array: Array<String> = [
  "vineet.harithas@honeywell.com",
  "i.jasmine@sampoorna.com",
  "l.jasmine@sampoorna.com",
  "raksha.nm@siemens.com",
  "itvsrec03@lucastvs.co.in",
  "ashwin.kalyan@sgi.com",
  "wpcareers@nokia.com",
  "krishnan@sanovi.com",
  "careers.adi@alcatel.com",
  "resume.idc@microchip.com",
  "nxp_fresher@neweraindia.com",
  "careers@tvec.in",
  "techcareers@ivycomptech.com",
  "rlad@melstar.com",
  "sanchita_roy@mcafee.com",
  "recruitment@ishisystems.com",
  "spdb@vsnl.com",
  "vyapin@vsnl.com",
  "sheetanshu_j@kellyit.co.in",
  "hr@tejastechindia.com",
  "hrindia@i2.com",
  "freshers@mphasis.com",
  "boon@onmobile.com",
  "globaljobs@ubics.com",
  "careers@zenithsoft.com",
  "campus2005@in.ibm.com",
  "geetha@sampoorna.com",
  "sonali@merittrac.com",
  "incorecruit@incotecindia.com",
  "career_blr@nokia.com",
  "india.rec@xansa.com",
  "careers.scs@siemens.com",
  "india@siemensvdo.com",
  "careers@infoappstech.com",
  "tejaswani.pednecar@eclerx.com",
  "siva.machiraju@oracle.com",
  "hrdindia@cordys.com",
  "s.shaffi@sampoorna.com",
  "sayantani.biswas@aricent.com",
  "divya.haridas@iflexsolutions.com",
  "rashmis@lucent.com",
  "manjula@cranessoftware.com",
  "liji.jojan@adeasolutions.com",
  "careers.india@cae.com",
  "hr@ptpl.com",
  "santhkumar@zte.com",
  "ashu.gupta@zte.com",
  "careers@qsitglobal.com",
  "careers@arisglobal.co.in",
  "anchal_bharadwaj@mindtree.com",
  "laxmi.anand@oracle.com",
  "cyril.george@gm.com",
  "shivananda.r@netapp.com",
  "shivakumarg@huawei.com"
]

export default function Home() {
  const sendMail = async (): Promise<void> => {
    const payload = {
      to: "soudarjya87@gmail.com",
      subject: "Application for Full Stack Developer Role",
      message: `Hi,

I hope this email finds you well. 
I am writing to express my interest in the Full Stack Developer role at your company. I work as a Full-stack freelancer,where I built InterviewEasy.in (Next.js) — a platform now used by 7,000+ users. I am also developing a logistics dashboard for a client.  
I have also worked as a Frontend Developer Intern at Driveefy.com.  

With hands-on full stack experience, I bring both technical depth and a track record of delivering scalable products. Please find my resume attached — feel free to reach out.  

Best regards,  
Soudarjya Guha  
+91 62943 62855`,
    };

    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    console.log("Mail response:", data);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-4">Send Email</h1>
      <button
        onClick={sendMail}
        className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Send Mail
      </button>
    </div>
  );
}
