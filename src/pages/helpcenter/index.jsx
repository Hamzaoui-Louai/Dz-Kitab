import { useState } from "react";
import SideBar from "../../components/sidebar";

const HelpCenter = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    subject: "",
    issue: "",
    message: "",
  });

  const faqs = [
    { id: 1, question: "How do I reset my Password?" },
    { id: 2, question: "How do I change my email address?" },
    { id: 3, question: "How can I update my payment information?" },
    { id: 4, question: "How do I delete my account?" },
    { id: 5, question: "How can I contact customer support?" },
  ];

  const handleFaqToggle = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleClear = () => {
    setFormData({
      subject: "",
      issue: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-10 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-2xl font-semibold mt-2">Help Center</p>
      </div>

      <div className="max-w-6xl mx-auto flex gap-8">
        <SideBar />
        <section className="flex-1 space-y-8">
          <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]">
            <div className="mb-8">
              <h2 className="text-lg font-semibold">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Find answers to common questions
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => handleFaqToggle(faq.id)}
                    className="w-full p-4 text-left flex justify-between items-center hover:bg-gray-50 transition"
                  >
                    <span className="font-medium">{faq.question}</span>
                    <span className="text-gray-400">
                      {openFaq === faq.id ? "▲" : "▼"}
                    </span>
                  </button>

                  {openFaq === faq.id && (
                    <div className="px-4 pb-4 pt-2 border-t border-gray-200">
                      <p className="text-gray-600 text-sm">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua. Ut enim ad minim veniam, quis nostrud
                        exercitation ullamco laboris.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(0,0,0,0.3)]">
            <div className="mb-8">
              <h2 className="text-lg font-semibold">Contact Support</h2>
              <p className="text-sm text-gray-500 mt-1">
                Can't find what you're looking for? Contact our support team
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm font-medium block mb-2">
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full h-11 rounded-lg border border-gray-300 px-4 outline-none focus:border-blue-500 transition bg-white"
                >
                  <option value="">Select a subject</option>
                  <option value="account">Account Issues</option>
                  <option value="payment">Payment Problems</option>
                  <option value="technical">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">
                  Describe your issue
                </label>
                <select
                  name="issue"
                  value={formData.issue}
                  onChange={handleInputChange}
                  className="w-full h-11 rounded-lg border border-gray-300 px-4 outline-none focus:border-blue-500 transition bg-white"
                >
                  <option value="">Select issue type</option>
                  <option value="login">Login Problems</option>
                  <option value="password">Password Reset</option>
                  <option value="privacy">Privacy Concerns</option>
                  <option value="bug">Report a Bug</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Please provide details about your issue..."
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-blue-500 transition resize-none"
                />
              </div>

              <div className="border-t border-gray-200 pt-6 mt-6">
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
                  >
                    Send
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HelpCenter;
