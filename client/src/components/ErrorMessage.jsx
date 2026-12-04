import {MdWarningAmber} from "react-icons/md";
import "./ErrorMessage.css";

export default function ErrorMessage({ error }) {
    return (
        <div className="error-message">
            {error && (
                <p>
                    <MdWarningAmber /><span>{error.message || "Error!"}</span>
                </p>
            )}
        </div>
    );
}
