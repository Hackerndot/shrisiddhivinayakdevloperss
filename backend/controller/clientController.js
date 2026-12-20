import Enquiry from "../model/enquiery.model.js";
import Property from "../model/properties.model.js";
import Settings from "../model/settings.model.js";

export const getProperties = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 9;
    const skip = (page - 1) * limit;


    const query = { isActive: true };

    if (req.query.featured) {
      query.featured = req.query.featured === 'true';
    }

    const totalProperties = await Property.countDocuments(query);
    const totalPages = Math.ceil(totalProperties / limit);

    const properties = await Property.find(query)
      .select('-__id -__v -timestamps') // Exclude _id and __v for cleaner response
      .skip(skip)
      .limit(limit)
      .lean();

    res.status(200).json({
      success: true,
      data: properties,
      pagination: {
        currentPage: page,
        totalPages,
        totalProperties,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    console.error("Error fetching properties:", error);
    res.status(500).json({ success: false, message: "Server Error: Could not fetch properties" });
  }
};

export const getPropertyDetails = async (req, res) => {
  try {
    const { id } = req.params;

    // Support finding by slug or fallback to object ID
    let query;
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { _id: id };
    } else {
      query = { slug: id };
    }

    const property = await Property.findOneAndUpdate(
      query,
      { $inc: { viewCount: 1 } },  // increment by 1
      { new: true }                // return updated document
    ).lean();

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found"
      });
    }

    res.status(200).json({
      success: true,
      data: property
    });

  } catch (error) {
    console.error("Error fetching property:", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Could not fetch property"
    });
  }
};
export const enquirySubmit = async (req, res) => {
  try {
    const { type, name, phone, message, propertyId } = req.body;

    if (type === "site") {
      if (!name || !phone || !message) {
        return res.status(400).json({
          success: false,
          message: "Name, phone, and message are required for site enquiries"
        });
      }
    }
    const enquiryData = {
      type,
      propertyId
    };

    if (type === "site") {
      enquiryData.name = name;
      enquiryData.phone = phone;
      enquiryData.message = message;
    }

    const newEnquiry = await Enquiry.create(enquiryData);

    res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
    });

  } catch (error) {
    console.error("Error submitting enquiry:", error);
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

export const getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne().lean();
    if (!settings) {
      settings = await Settings.create({});
    }
    // Only return public fields
    const publicSettings = {
      companyName: settings.companyName,
      phoneNumber: settings.phoneNumber,
      supportEmail: settings.supportEmail,
      address: settings.address,
      coverImage: settings.coverImage
    };
    res.status(200).json({ success: true, data: publicSettings });
  } catch (error) {
    console.error("Error fetching settings:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

