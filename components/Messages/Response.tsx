import { MessageStore } from "@/src/zustand/msgStore";

export default function Response() {
  const { clearMessage, message, isSuccess } = MessageStore();

  return (
    <div className={`overlay `} onClick={clearMessage}>
      <div className="stat_card response">
        {isSuccess ? (
          <i className="bi bi-shield-check text-4xl text-green-500"></i>
        ) : (
          <i className="bi bi-exclamation-octagon text-4xl text-red-700"></i>
        )}
        <p
          className={`mt-3 text-center ${
            isSuccess ? "text-green-500" : "text-red-700"
          }`}
        >
          {message}
        </p>
      </div>
    </div>
  );
}
