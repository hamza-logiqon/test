import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUserProfile, updateUserProfile } from "@/services/user";
import { showToast } from "@/store/utils/toast";

export const fetchProfile = createAsyncThunk(
  "profile/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getUserProfile();
      return res.data;
    } catch (err) {
      showToast("error", "Failed to fetch profile!");
      return rejectWithValue(err.response?.data);
    }
  }
);

export const saveProfile = createAsyncThunk(
  "profile/save",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await updateUserProfile(formData);
      showToast("success", "Profile updated successfully!");
      return res.data;
    } catch (err) {
      showToast("error", "Failed to update profile");
      return rejectWithValue(err.response?.data);
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    user: null,
    profile: {
      firstName: "",
      lastName: "",
      username: "",
      bio: "",
    },
    profileImg: null,
      profileShape: "circle",
    logoImg: null,
    bannerImg: null,
    selectedBg: "none",
    blur: 50,
    textColor: "#ffffff",
    fontFamily: "Inter",
    linkStyle: "icons",
    customLinkStyle: "carousal",
    linkColor: "", 
    titleColor: "",
    backgroundColor: "",
    customtitleColor: "",
    custombackgroundColor: "",
    casualBg: "gradient",
    platformLinks: [],
    customLinks: [],
    leadCapture: false,
    emailToggle: false,
    emailLayout: "left",
    saveContact: false,
    products: [],
    productLayout : "carousal",
    medias: [],
    mediaLayout: "carousal",
    emailBtnBgColor: "",
    emailBtnTextColor: "",
    saveBtnBgColor: "",
    saveBtnTextColor: "",
    productCardbgColor: "",
    productCardTextColor: "",
    buyBtnBgColor: "",
    buyBtnTextColor: "",


    loading: false,
    cropModalOpen: false,
    cropImageSrc: null,
    cropType: "round",
    cropFor: "",
    activeTab: "profile",
  },
  reducers: {
    setActiveTab(state, { payload }) {
      state.activeTab = payload;
    },
    setLinkStyle: (state, action) => {
      const payload = action.payload;
      if (typeof payload === "string") {
        state.linkStyle = payload;
      } else if (payload && typeof payload === "object") {
        if (payload.id) state.linkStyle = payload.id;
        if (payload.casualBg !== undefined) state.casualBg = payload.casualBg;
      }
    },
    setProducts: (state, action) => {
      state.products = action.payload;
    },
        setProfileShape: (state, action) => {
      state.profileShape = action.payload; // "circle" or "square"
    },
    setCropResult(state, { payload }) {
  const { type, url, shape } = payload;
  if (type === "profile") {
    state.profileImg = url;
    state.profileShape = shape; // reflect shape
  }
  if (type === "logo") {
    state.logoImg = url;
    state.logoShape = shape;
  }
  if (type === "banner") {
    state.bannerImg = url;
    state.bannerShape = shape;
  }
}
,
addProduct: (state, action) => {
  state.products.push({
    ...action.payload,
    isVisible: true,
  });
},

    setProductLayout: (state, action) => {
      state.productLayout = action.payload;
    },
    setproductCardbgColor: (state, action) => {
      state.productCardbgColor = action.payload;
    },
    setbuyBtnBgColor: (state, action) => {
      state.buyBtnBgColor = action.payload;
    },
    setbuyBtnTextColor: (state, action) => {
      state.buyBtnTextColor = action.payload;
    },
    setproductCardTextColor: (state, action) => {
      state.productCardTextColor = action.payload;
    },
    setMedias: (state, action) => {
      state.medias = action.payload;
    },
    addMedia: (state, action) => {
      state.medias.push(action.payload);
    },
    setMediaLayout: (state, action) => {
      state.mediaLayout = action.payload;
    },
    setLeadCapture: (state, action) => {
      state.leadCapture = action.payload;
    },
 toggleProductVisibility: (state, action) => {
  const id = action.payload;
  const product = state.products.find(p => p.id === id);
  if (product) {
    product.isVisible = !product.isVisible;
  }
},

    setEmailToggle: (state, action) => {
      state.emailToggle = action.payload;
    },
    setEmailLayout: (state, action) => {
      state.emailLayout = action.payload;
    },
    setSaveContact: (state, action) => {
      state.saveContact = action.payload;
    },
    setEmailBtnBgColor: (state, action) => {
      state.emailBtnBgColor = action.payload;
    },
    setEmailBtnTextColor: (state, action) => {
      state.emailBtnTextColor = action.payload;
    },

    setSaveBtnBgColor: (state, action) => {
      state.saveBtnBgColor = action.payload;
    },
    setSaveBtnTextColor: (state, action) => {
      state.saveBtnTextColor = action.payload;
    },

   setColorCustomization: (state, action) => {
      const { colorType, colorValue } = action.payload;
      console.log("Reducer received:", action.payload);
      if (colorType === 'url') {
      state.linkColor = colorValue;
      } else if (colorType === "name") {
        state.titleColor = colorValue;
      } else if (colorType === "background") {
        state.backgroundColor = colorValue;
      }
    },
    setcustomColorCustomization: (state, action) => {
      const { colorType, colorValue } = action.payload;
      console.log("Reducer received:", action.payload);
       if (colorType === "name") {
        state.customtitleColor = colorValue;
      } else if (colorType === "background") {
        state.custombackgroundColor = colorValue;
      }
    },
    setcustomLinkstyle: (state, action) => {
      const payload = action.payload;
      if (typeof payload === "string") {
        state.customLinkStyle = payload;
      }
      if (payload && typeof payload === "object") {
        if (payload.id) state.customLinkStyle = payload.id;
      }

    },
    setCropModal(state, { payload }) {
      state.cropModalOpen = payload.open;
      if (payload.src !== undefined) state.cropImageSrc = payload.src;
      if (payload.type) state.cropType = payload.type;
      if (payload.for) state.cropFor = payload.for;
    },
    setCropResult(state, { payload }) {
      const { type, url } = payload;
      if (type === "profile") state.profileImg = url;
      if (type === "logo") state.logoImg = url;
      if (type === "banner") state.bannerImg = url;
    },
    setProfileField(state, { payload }) {
      const { name, value } = payload;
      state.profile[name] = value;
    },
// In profileSlice
toggleVisibility: (state, action) => {
  const id = action.payload;
  const product = state.products.find((p) => p.id === id);  
  if (product) {
    product.isVisible = !product.isVisible; 
  }
},
toggleLinkVisibility: (state, action) => {
  const id = action.payload;
  const link = state.platformLinks.find((p) => p.id === id);  
  if (link) {
    link.isVisible = !link.isVisible; 
  }
},
 addPlatformLink: (state, action) => {
  const newLink = {
    ...action.payload,
    isVisible: true, // Set isVisible to true when the link is added
  };
  state.platformLinks.push(newLink);
},
    removePlatformLink: (state, action) => {
      state.platformLinks.splice(action.payload, 1); 
    },
    setPlatformLinks: (state, action) => {
      state.platformLinks = action.payload;
    },

        addCustomLink: (state, action) => {
      state.customLinks.push(action.payload);
    },
    removeCustomLink: (state, action) => {
      state.customLinks.splice(action.payload, 1); // action.payload = index
    },
    setCustomLinks: (state, action) => {
      state.customLinks = action.payload;
    },

    setBg(state, { payload }) { state.selectedBg = payload; },
    setBlur(state, { payload }) { state.blur = payload; },
    setTextColor(state, { payload }) { state.textColor = payload; },
    setFontFamily(state, { payload }) { state.fontFamily = payload; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (s) => { s.loading = true; })
      .addCase(fetchProfile.fulfilled, (s, { payload }) => {
        s.loading = false;
        s.user = payload.user;
        const p = payload.profile || {};

        // Profile fields
        s.profile = {
          firstName: p.firstName || "",
          lastName: p.lastName || "",
          username: p.user?.username || "",
          bio: p.bio || "",
        };

        // Images
        s.profileImg = p.profileUrl || null;
        s.logoImg = p.logoImageURL || null;
        s.bannerImg = p.bannerImageURL || null;

        // Background
        const bgImg = p.customization?.backgroundImageURL;
        const bgCol = p.customization?.backgroundColor;
        if (bgImg && (bgImg.includes("http") || bgImg.includes("blob:"))) {
          s.selectedBg = bgImg;
        } else if (bgCol && !bgCol.includes("http")) {
          s.selectedBg = bgCol;
        } else {
          s.selectedBg = "none";
        }

        // Customization
        s.fontFamily = p.customization?.fontFamily || "Inter";
        s.textColor = p.customization?.textColor || "#ffffff";
        s.blur = p.customization?.backgroundBlur || 50;

        // LOAD PLATFORM LINKS FROM API
        s.platformLinks = p.platformLinks || [];
      })
      .addCase(fetchProfile.rejected, (s) => { s.loading = false; })

      .addCase(saveProfile.pending, (s) => { s.loading = true; })
      .addCase(saveProfile.fulfilled, (s, { payload }) => {
        s.loading = false;
        // Optionally update platformLinks if backend returns updated list
        if (payload.profile?.platformLinks) {
          s.platformLinks = payload.profile.platformLinks;
        }
      })
      .addCase(saveProfile.rejected, (s) => { s.loading = false; });
  },
});

// EXPORT ALL ACTIONS
export const {
  setActiveTab,
  setCropModal,
  setCropResult,
  setProfileField,
  setBg,
  setBlur,
  setTextColor,
  setFontFamily,
  setLinkStyle,
  addPlatformLink,
  removePlatformLink,
  setPlatformLinks,
  addCustomLink,
  removeCustomLink,
  setColorCustomization,
  setcustomColorCustomization,
  setCustomLinks,
  setcustomLinkstyle,
  setLeadCapture,
  setEmailLayout,
  setSaveContact,
  setProducts,
  addProduct,
  setProductLayout,
  setMediaLayout,
  addMedia,
  setMedias,
  setEmailToggle,
  setEmailBtnBgColor,
  setEmailBtnTextColor,
  setSaveBtnBgColor,
  setSaveBtnTextColor,
  setproductCardTextColor,
  setproductCardbgColor,
  setbuyBtnBgColor,
  setbuyBtnTextColor,
  toggleVisibility,
  toggleLinkVisibility,
  setProfileShape
} = profileSlice.actions;

export default profileSlice.reducer;