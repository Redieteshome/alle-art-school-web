import { MapPin, Phone, Mail } from "lucide-react";

const emails = ["admissions@alle.edu.et", "info@alle.edu.et", "research@alle.edu.et"];

const hours = [
  { day: "Monday – Friday", time: "8:00 AM – 5:00 PM" },
  { day: "Saturday", time: "9:00 AM – 1:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function OfficeInfo() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900">Office Information</h2>

      <div className="mt-6 space-y-6">
        {/* Main Campus */}
        <div className="flex gap-3">
          <MapPin className="mt-1 h-5 w-5 shrink-0 text-orange-500" />
          <div>
            <p className="font-semibold text-gray-900">Main Campus</p>
            <p className="text-sm text-gray-600">P.O. Box 1176, Addis Ababa, Ethiopia</p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex gap-3">
          <Phone className="mt-1 h-5 w-5 shrink-0 text-orange-500" />
          <div>
            <p className="font-semibold text-gray-900">Phone</p>
            <p className="text-sm text-gray-600">+251 11 566 7890</p>
          </div>
        </div>

        {/* Email */}
        <div className="flex gap-3">
          <Mail className="mt-1 h-5 w-5 shrink-0 text-orange-500" />
          <div>
            <p className="font-semibold text-gray-900">Email</p>
            {emails.map((email) => (
              <p key={email} className="text-sm text-gray-600">
                {email}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Office Hours */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-gray-900">Office Hours</h2>
        <div className="mt-4 space-y-1">
          {hours.map((h) => (
            <p key={h.day} className="text-sm text-gray-600">
              <span className="font-medium text-gray-800">{h.day}:</span> {h.time}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}