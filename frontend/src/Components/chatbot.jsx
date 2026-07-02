import { useEffect, useState } from "react";
import "./Chatbot.css";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! Welcome to Warrior Tech Solutions. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHint(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const getBotReply = (message) => {
    const text = message.toLowerCase();

    if (text.includes("staffing") || text.includes("hire")) {
      return "We provide IT staffing support for contract, contract-to-hire, and full-time roles. Please share your hiring requirement.";
    }

    if (
      text.includes("career") ||
      text.includes("job") ||
      text.includes("opening")
    ) {
      return "You can visit our Careers page to view current openings and apply for available roles.";
    }

    if (text.includes("training")) {
      return "We offer professional training programs in technologies like Salesforce, Data Engineering, Cloud, Full Stack, and QA Automation.";
    }

    if (text.includes("contact")) {
      return "You can contact us through the Contact Us section or email us at info@warriortechsolutions.com.";
    }

    if (text.includes("service")) {
      return "Our services include IT Staffing, Software Development, Professional Training, Outsourcing, Technical Support, and Cloud & Data Solutions.";
    }

    return "Thank you for your message. One of our team members will assist you shortly. You can also use the Contact Us form for detailed inquiries.";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input,
    };

    const botMessage = {
      sender: "bot",
      text: getBotReply(input),
    };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  const handleOpenChat = () => {
    setOpen(true);
    setShowHint(false);
  };

  return (
    <>
      {open && (
        <div className="chatWindow">
          <div className="chatHeader">
            <div>
              <h3>Warrior Assistant</h3>
              <p>Online Support</p>
            </div>

            <button onClick={() => setOpen(false)}>×</button>
          </div>

          <div className="chatBody">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={msg.sender === "bot" ? "botMessage" : "userMessage"}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="quickQuestions">
            <button onClick={() => setInput("Tell me about staffing services")}>
              Staffing
            </button>
            <button onClick={() => setInput("Current job openings")}>
              Careers
            </button>
            <button onClick={() => setInput("Training programs")}>
              Training
            </button>
          </div>

          <div className="chatInput">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
            />

            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}

      {!open && showHint && (
        <div className="chatHint" onClick={handleOpenChat}>
          <strong>Need help?</strong>
          <span>Chat with us</span>
        </div>
      )}

      <button className="chatButton" onClick={open ? () => setOpen(false) : handleOpenChat}>
        <span className="chatBadge">1</span>
        💬
      </button>
    </>
  );
}

export default Chatbot;