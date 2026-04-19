"use client";

export default function DoctorDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-xl medical-glow flex items-center gap-5 border border-outline-variant/10 shadow-sm">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>calendar_month</span>
          </div>
          <div>
            <p className="text-on-surface-variant text-sm font-medium">Appointments Today</p>
            <p className="text-2xl font-bold text-on-surface">12</p>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl medical-glow flex items-center gap-5 border border-outline-variant/10 shadow-sm">
          <div className="w-12 h-12 rounded-lg bg-secondary-container/30 flex items-center justify-center text-on-secondary-container">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>person</span>
          </div>
          <div>
            <p className="text-on-surface-variant text-sm font-medium">Total Patients</p>
            <p className="text-2xl font-bold text-on-surface">1,284</p>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-xl medical-glow flex items-center gap-5 border border-outline-variant/10 shadow-sm">
          <div className="w-12 h-12 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          </div>
          <div>
            <p className="text-on-surface-variant text-sm font-medium">Average Rating</p>
            <p className="text-2xl font-bold text-on-surface">4.9<span className="text-sm font-normal text-on-surface-variant ml-1">/5</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center px-2">
            <h2 className="text-xl font-bold tracking-tight text-on-surface">Today's Schedule</h2>
            <button className="text-primary font-semibold text-sm hover:underline">View Calendar</button>
          </div>
          <div className="space-y-4">
            {[
              { time: "09:30", period: "AM", name: "Sarah Jenkins", reason: "Post-Op Checkup • Consultation" },
              { time: "10:15", period: "AM", name: "Marcus Thorne", reason: "General Physical • Annual Review" },
              { time: "11:00", period: "AM", name: "Elena Rodriguez", reason: "Joint Pain Assessment • Orthopedics" },
              { time: "01:45", period: "PM", name: "Arthur Vance", reason: "Follow-up • Cardiology" },
            ].map((appt, idx) => (
              <div key={idx} className="group bg-surface-container-lowest p-5 rounded-xl transition-all hover:bg-surface-container-low border border-outline-variant/5 shadow-sm hover:border-outline-variant/15">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-center px-3 border-r border-outline-variant/20">
                      <p className="text-xs font-bold text-primary uppercase tracking-tighter">{appt.time}</p>
                      <p className="text-[10px] text-on-surface-variant font-medium">{appt.period}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors">{appt.name}</h4>
                      <p className="text-xs text-on-surface-variant">{appt.reason}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="px-4 py-2 text-xs font-bold text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors">View Records</button>
                    <button className="px-4 py-2 text-xs font-bold text-white bg-primary rounded-lg shadow-sm hover:shadow-md transition-all active:scale-95">Accept</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-center px-2">
            <h2 className="text-xl font-bold tracking-tight text-on-surface">Patient Queue</h2>
            <span className="bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">3 Waiting</span>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-6 space-y-6">
            {[
              { name: "Lydia Wright", time: "14 mins", type: "Routine", status: "online", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgg20g571Uu23shPNlnX5vsbaUgoK_tDZzM5e8BjRjv_KR6VeWrY-1JdIzSpQz_VinK0CeKKzjqi2XiB2sm7TM37_WkYD6_EBemkDgJEC17lBEsRQctLaLB4v-B7_wGg_DawuR4CED9zeGWx9HcpJKNGOcM6lAgU16QDeo7-pwZCyX5weaQC7O9wQ5I3l-06XcjHjZBMPKY7vhAzFE2P-76alJ_b8-3qx1sIPONz07xiVuHl2FFgRCYdjqShgebHcj47p2cdP9VPU" },
              { name: "Samuel Chen", time: "8 mins", type: "Urgent", status: "online", urgent: true, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBw_jdJxgR9h-OiufDeej2A-h8RUGfmoPzHmHo5vMFokkAxcuAfKDMBvY40_tN4fftFStW3eO6dbXByrtXCO6qQC170iZAYrtcRBwdtHxYJUMSlTnv3SeMFbd81hgLsrtBSu7WjfkNhS3c35GAOAUi25AV5R8DDA7cAH9pm-rS6Z5BFXGBkRrLhYhiC2WICSXUa6uWy-gyv47KjmEqhC6HTcWNaodRMMLy7NfpDQknWHC8KwImyzc3zqxZKyaY3nDyOMhEGb7Me5XY" },
              { name: "Anita Patel", time: "5 mins", type: "Check-in", status: "online", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBofLVNJx0PJHfkfKd4dyh4np2PS2rxFlPbMuJuuY37h2dLVeFHWYplQtv7IZuaCNz9h_W5QX07HXONhxdbloBhFsmJP2BHN-NoXTq6SX9oHm0FC6RmHCCKyPYukMoiHyCxD_rVWL-o7krNwvkme5uAlvjgrsiQ97ZvxMpC_FkIPmFThFRCgMnfpf5SZSd-UA7ldhWkpf8NkoEZ1qyIHyde6orkccvJ6GPqZdkoS7XEX08iNoxKTRoIELe7ETltBtNub6V6XQxr_xs" },
            ].map((patient, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="relative">
                  <img alt={patient.name} className="w-12 h-12 rounded-full object-cover" src={patient.img} />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-secondary border-2 border-surface-container-low rounded-full"></span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-on-surface text-sm">{patient.name}</h4>
                  <p className="text-xs text-on-surface-variant">Waiting for {patient.time}</p>
                  <div className="mt-2 flex items-center gap-1.5">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-semibold uppercase ${patient.urgent ? 'bg-error-container text-on-error-container' : 'bg-primary/10 text-primary'}`}>
                      {patient.type}
                    </span>
                  </div>
                </div>
                <button className="text-primary hover:bg-white p-1 rounded transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            ))}
            <button className="w-full py-3 border-2 border-dashed border-outline-variant/30 rounded-xl text-xs font-bold text-on-surface-variant hover:border-primary/50 hover:text-primary transition-all">
              Call Next Patient
            </button>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-2xl medical-glow border border-outline-variant/5 shadow-sm">
            <h3 className="text-sm font-bold text-on-surface mb-4">Critical Tasks</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20"></div>
                  <div className="w-0.5 flex-1 bg-outline-variant/20 my-1"></div>
                </div>
                <div className="pb-4">
                  <p className="text-xs font-bold text-on-surface">Review Lab Results</p>
                  <p className="text-[10px] text-on-surface-variant">Patient: Samuel Chen • High Priority</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-outline-variant/40"></div>
                  <div className="w-0.5 flex-1 bg-outline-variant/20 my-1"></div>
                </div>
                <div className="pb-4">
                  <p className="text-xs font-bold text-on-surface">Update Prescription</p>
                  <p className="text-[10px] text-on-surface-variant">Sarah Jenkins • Digital Signature Needed</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-outline-variant/40"></div>
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface text-on-surface-variant/60">Submit Insurance Claims</p>
                  <p className="text-[10px] text-on-surface-variant/40">End of shift task</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}