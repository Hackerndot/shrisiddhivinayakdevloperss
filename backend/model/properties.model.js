import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({

  title: {
    type: String,
    required: [true, 'Property title is required'],
    trim: true
  },
  slug: {
    type: String,
    unique: true
  },
  price: {
    type: String,
    required: [true, 'Price is required'],
    trim: true
  },
  type: {
    type: String,
    enum: ['flat', 'house', 'plot', 'commercial'],
    default: 'flat',
    required: true
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },


  specs: {
    area: { type: String, trim: true },
    bhk: { type: String, trim: true },
    bathrooms: { type: String, trim: true },
    furnishing: { type: String, trim: true },
    facing: { type: String, trim: true },
    parking: { type: String, trim: true },
    balconies: { type: String, trim: true },
    floorLevel: { type: String, trim: true },
    plotLength: { type: String, trim: true },
    plotWidth: { type: String, trim: true },
    openSides: { type: String, trim: true },
    boundaryWall: { type: String, trim: true },
    amenities: [{ type: String }]
  },


  images: [{
    type: String
  }],


  seo: {
    metaTitle: {
      type: String,
      trim: true
    },
    metaDescription: {
      type: String,
      trim: true
    },
    keywords: {
      type: String,
      trim: true
    },

    headerScripts: {
      type: String,
      default: ''
    }
  },


  isActive: {
    type: Boolean,
    default: true
  },
  showPrice: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  viewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Pre-save hook to auto-generate slug from title
propertySchema.pre('save', async function () {
  if (this.isModified('title') || !this.slug) {
    let baseSlug = this.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    let newSlug = baseSlug;
    let counter = 1;

    try {
      while (await this.constructor.findOne({ slug: newSlug, _id: { $ne: this._id } })) {
        newSlug = `${baseSlug}-${counter}`;
        counter++;
      }
      this.slug = newSlug;
    } catch (err) {
      throw err;
    }
  }
});

const Property = mongoose.model('Property', propertySchema);
export default Property;