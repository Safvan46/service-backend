const services=require('../Models/serviceModel')

// GET all services
exports.getServices = async (req, res) => {
    try {
        const allServices = await services.find();
        res.status(200).json(allServices);
    } catch (e) {
        console.log(e);
        res.status(500).json(e);
    }
};

// ADD new service
exports.addService = async (req, res) => {
    try {
        const { name, description, price,createdBy } = req.body;

        if (!name || !price || !createdBy) {
            return res.status(400).json("Name and price are required");
        }

        const newService = new services({ name, description, price,createdBy });
        await newService.save();

        res.status(201).json("Service added successfully!");
    } catch (e) {
        console.log(e);
        res.status(500).json(e);
    }
};

// UPDATE service
exports.updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await services.findByIdAndUpdate(id, req.body, { new: true });

        if (!updated) {
            return res.status(404).json("Service not found");
        }

        res.status(200).json(updated);
    } catch (e) {
        console.log(e);
        res.status(500).json(e);
    }
};

// DELETE service
exports.deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await services.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json("Service not found");
        }

        res.status(200).json("Service deleted successfully!");
    } catch (e) {
        console.log(e);
        res.status(500).json(e);
    }
};
