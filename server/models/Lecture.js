
const mongoose = require("mongoose");

const lectureSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },

    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    topic: {
      type: String,
      required: true,
      trim: true
    },

    lectureDate: {
      type: String,
      required: true
    },

    startTime: {
      type: String,
      required: true
    },

    endTime: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

lectureSchema.index(
  { instructor: 1, lectureDate: 1 },
  { unique: true }
);

module.exports = mongoose.model("Lecture", lectureSchema);
