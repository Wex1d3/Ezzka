import mongoose from "mongoose";

const cafeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Название не может быть пустым"],
    trim: true,
  },
  address: {
    type: String,
    required: [true, "Адрес не может быть пустым"],
    trim: true,
  },
  image: {
    type: String,
    default: "",
  },
  menu: [
    {
      name: { type: String, required: true, trim: true },
      price: { type: Number, required: true, min: 0 },
    },
  ],
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,
  },
});

export default mongoose.model("Cafe", cafeSchema);