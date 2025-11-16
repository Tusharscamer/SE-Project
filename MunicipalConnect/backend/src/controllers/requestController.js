import Request from "../models/Request.js";

export const getRequests = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate("citizen department assignedTo", "name email role")
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createRequest = async (req, res) => {
  try {
    const request = new Request(req.body);
    await request.save();
    res.status(201).json(request);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateRequestStatus = async (req, res) => {
  const { status, message, by } = req.body;
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    request.status = status || request.status;
    request.history.push({ status, message, by });
    await request.save();

    res.json({ message: "Status updated", request });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteRequest = async (req, res) => {
  try {
    await Request.findByIdAndDelete(req.params.id);
    res.json({ message: "Request deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
