import Enquiry from '../model/enquiery.model.js';
import Property from '../model/properties.model.js';
import Settings from '../model/settings.model.js';

export const addProperty = async (req, res) => {
    try {

        const {
            title,
            price,
            type,
            location,
            description,
            specs,
            images,
            seo,
            featured,
            isActive,
            showPrice // Added
        } = req.body;


        if (!title || !price || !location || !type) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields: title, price, type, location"
            });
        }
        const newProperty = new Property({
            title,
            price,
            type,
            location,
            description,
            specs: {
                area: specs?.area || '',
                bhk: specs?.bhk || '',
                bathrooms: specs?.bathrooms || '',
                furnishing: specs?.furnishing || '',
                facing: specs?.facing || '',
                parking: specs?.parking || '',
                balconies: specs?.balconies || '',
                floorLevel: specs?.floorLevel || '',
                plotLength: specs?.plotLength || '',
                plotWidth: specs?.plotWidth || '',
                openSides: specs?.openSides || '',
                boundaryWall: specs?.boundaryWall || '',
                amenities: specs?.amenities || []
            },
            images: images || [], // Expecting array of URL strings
            seo: {
                metaTitle: seo?.metaTitle || title,
                metaDescription: seo?.metaDescription || description?.substring(0, 160) || '',
                keywords: seo?.keywords || '',
                headerScripts: seo?.headerScripts || '',
                bodyScripts: seo?.bodyScripts || ''
            },

            featured: featured || false,
            isActive: isActive !== undefined ? isActive : true,
            showPrice: showPrice !== undefined ? showPrice : true // Logic added
        });
        const savedProperty = await newProperty.save();
        res.status(201).json({
            success: true,
            message: "Property created successfully",
            data: savedProperty
        });

    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }

        // Handle General Server Errors
        console.error("Error adding property:", error);
        res.status(500).json({
            success: false,
            message: "Server Error: Could not add property"
        });
    }
};
export const updateProperty = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        // Let mongoose handle ID uniqueness, but manually update slug if title changed
        if (updateData.title && !updateData.slug) {
            let baseSlug = updateData.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            let newSlug = baseSlug;
            let counter = 1;

            while (await Property.findOne({ slug: newSlug, _id: { $ne: id } })) {
                newSlug = `${baseSlug}-${counter}`;
                counter++;
            }
            updateData.slug = newSlug;
        }

        const updatedProperty = await Property.findByIdAndUpdate(id, updateData, { new: true });
        if (!updatedProperty) {
            return res.status(404).json({ success: false, message: "Property not found" });
        }
        res.status(200).json({ success: true, message: "Property updated successfully", data: updatedProperty });
    } catch (error) {
        console.error("Error updating property:", error);
        res.status(500).json({ success: false, message: "Server Error: Could not update property" });
    }
}
export const deleteProperty = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedProperty = await Property.findByIdAndDelete(id);
        if (!deletedProperty) {
            return res.status(404).json({ success: false, message: "Property not found" });
        }
        res.status(200).json({ success: true, message: "Property deleted successfully" });
    } catch (error) {
        console.error("Error deleting property:", error);
        res.status(500).json({ success: false, message: "Server Error: Could not delete property" });
    }
}
export const getProperties = async (req, res) => {
    try {
        const properties = await Property.find().lean();
        res.status(200).json({ success: true, data: properties });
    } catch (error) {
        console.error("Error fetching properties:", error);
        res.status(500).json({ success: false, message: "Server Error: Could not fetch properties" });
    }
}
export const getPropertyById = async (req, res) => {
    try {
        const { id } = req.params;
        let query;
        if (id.match(/^[0-9a-fA-F]{24}$/)) {
            query = { _id: id };
        } else {
            query = { slug: id };
        }

        const property = await Property.findOne(query).lean();

        if (!property) {
            return res.status(404).json({ success: false, message: "Property not found" });
        }
        res.status(200).json({ success: true, data: property });
    } catch (error) {
        console.error("Error fetching property:", error);
        res.status(500).json({ success: false, message: "Server Error: Could not fetch property" });
    }
}
export const getDashboardStats = async (req, res) => {
    try {
        const result = await Property.aggregate([
            {
                $group: {
                    _id: null,
                    totalViews: { $sum: "$viewCount" }
                }
            }
        ]);

        const totalViews = result.length > 0 ? result[0].totalViews : 0;
        const totalProperties = await Property.countDocuments();
        const totalLeads = await Enquiry.countDocuments();
        const conversionRate = totalProperties > 0 ? ((totalLeads / totalViews) * 100).toFixed(2) : "0.00";
        res.status(200).json({ success: true, data: { totalViews, totalProperties, totalLeads, conversionRate } });
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        res.status(500).json({ success: false, message: "Server Error: Could not fetch dashboard stats" });
    }
}

export const getLeads = async (req, res) => {
    try {
        const leads = await Enquiry.find({ type: "site" })
            .select('name phone type status createdAt message')
            .sort({ createdAt: -1 })
            .lean();


        res.status(200).json({
            success: true,
            data: leads
        });

    } catch (error) {
        console.error("Error fetching leads:", error);
        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
}

export const updateLead = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const updatedLead = await Enquiry.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!updatedLead) {
            return res.status(404).json({ success: false, message: "Lead not found" });
        }
        res.status(200).json({ success: true, message: "Lead status updated", data: updatedLead });
    } catch (error) {
        console.error("Error updating lead:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
}

export const deleteLead = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedLead = await Enquiry.findByIdAndDelete(id);

        if (!deletedLead) {
            return res.status(404).json({ success: false, message: "Lead not found" });
        }
        res.status(200).json({ success: true, message: "Lead deleted successfully" });
    } catch (error) {
        console.error("Error deleting lead:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
}

export const getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create({});
        }
        res.status(200).json({ success: true, data: settings });
    } catch (error) {
        console.error("Error fetching settings:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
}

export const updateSettings = async (req, res) => {
    try {
        // Find existing settings or create new if not exists
        let settings = await Settings.findOne();

        if (settings) {
            // Update fields
            Object.assign(settings, req.body);
            await settings.save();
        } else {
            settings = await Settings.create(req.body);
        }

        res.status(200).json({ success: true, message: "Settings updated", data: settings });
    } catch (error) {
        console.error("Error updating settings:", error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
}
