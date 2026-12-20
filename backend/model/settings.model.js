import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: true,
        default: "Shri Siddhivinayak Developers"
    },
    supportEmail: {
        type: String,
        required: true,
        default: "sales@shrisiddhivinayak.com"
    },
    phoneNumber: {
        type: String,
        default: "+91 95035 82424"
    },
    address: {
        type: String,
        default: ""
    }
}, { timestamps: true });

const Settings = mongoose.model('Settings', settingsSchema);

export default Settings;
