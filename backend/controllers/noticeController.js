const Notice = require("../models/Notice");

// ==========================================
// GET ALL NOTICES
// ==========================================

exports.getNotices = async (req, res) => {
  try {
    const notices = await Notice.find()
      .sort({ createdAt: -1 });

    res.status(200).json(notices);

  } catch (error) {
    console.error("Get Notices Error:", error);

    res.status(500).json({
      message: "Unable to load notices",
      error: error.message
    });
  }
};


// ==========================================
// GET PUBLISHED NOTICES FOR STUDENTS
// ==========================================

exports.getStudentNotices = async (req, res) => {
  try {
    const today = new Date();

    const notices = await Notice.find({
      status: "Published",
      $or: [
        { expiryDate: null },
        { expiryDate: { $gte: today } }
      ]
    })
      .sort({ createdAt: -1 });

    res.status(200).json(notices);

  } catch (error) {
    console.error(
      "Get Student Notices Error:",
      error
    );

    res.status(500).json({
      message: "Unable to load student notices",
      error: error.message
    });
  }
};


// ==========================================
// GET SINGLE NOTICE
// ==========================================

exports.getNoticeById = async (req, res) => {
  try {
    const notice = await Notice.findById(
      req.params.id
    );

    if (!notice) {
      return res.status(404).json({
        message: "Notice not found"
      });
    }

    res.status(200).json(notice);

  } catch (error) {
    console.error(
      "Get Notice Error:",
      error
    );

    res.status(500).json({
      message: "Unable to load notice",
      error: error.message
    });
  }
};


// ==========================================
// CREATE NOTICE
// ==========================================

exports.createNotice = async (req, res) => {
  try {
    const {
      title,
      message,
      type,
      audience,
      expiryDate,
      status
    } = req.body;


    // Required fields

    if (!title || !message) {
      return res.status(400).json({
        message:
          "Notice title and message are required"
      });
    }


    // Create notice

    const notice = await Notice.create({
      title: title.trim(),

      message: message.trim(),

      type:
        type || "General",

      audience:
        audience || "All Students",

      expiryDate:
        expiryDate
          ? new Date(expiryDate)
          : null,

      status:
        status || "Published"
    });


    res.status(201).json({
      message:
        "Notice created successfully",

      notice
    });

  } catch (error) {
    console.error(
      "Create Notice Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to create notice",
      error: error.message
    });
  }
};


// ==========================================
// UPDATE NOTICE
// ==========================================

exports.updateNotice = async (req, res) => {
  try {
    const {
      title,
      message,
      type,
      audience,
      expiryDate,
      status
    } = req.body;


    const notice =
      await Notice.findById(
        req.params.id
      );


    if (!notice) {
      return res.status(404).json({
        message: "Notice not found"
      });
    }


    // Update fields only if provided

    if (title !== undefined) {
      notice.title =
        title.trim();
    }


    if (message !== undefined) {
      notice.message =
        message.trim();
    }


    if (type !== undefined) {
      notice.type =
        type;
    }


    if (audience !== undefined) {
      notice.audience =
        audience;
    }


    if (expiryDate !== undefined) {
      notice.expiryDate =
        expiryDate
          ? new Date(expiryDate)
          : null;
    }


    if (status !== undefined) {
      notice.status =
        status;
    }


    await notice.save();


    res.status(200).json({
      message:
        "Notice updated successfully",

      notice
    });

  } catch (error) {
    console.error(
      "Update Notice Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to update notice",
      error: error.message
    });
  }
};


// ==========================================
// DELETE NOTICE
// ==========================================

exports.deleteNotice = async (req, res) => {
  try {
    const notice =
      await Notice.findByIdAndDelete(
        req.params.id
      );


    if (!notice) {
      return res.status(404).json({
        message: "Notice not found"
      });
    }


    res.status(200).json({
      message:
        "Notice deleted successfully"
    });

  } catch (error) {
    console.error(
      "Delete Notice Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to delete notice",
      error: error.message
    });
  }
};