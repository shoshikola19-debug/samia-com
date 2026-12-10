/* SAMIA.COM — frontend only. Talks to the same-origin JSON API. */
(function () {
  'use strict';

  /* ---------------- i18n ---------------- */
  var I18N = {
    bn: {
      tagline: 'সার্ভিস, ভিডিও ও বাজার — এক প্ল্যাটফর্মে সবকিছু',
      home: 'হোম', services: 'সার্ভিস', videos: 'ভিডিও', bazaar: 'বাজার', orders: 'অর্ডার', wallet: 'ওয়ালেট',
      dashboard: 'ড্যাশবোর্ড', admin: 'অ্যাডমিন', login: 'লগইন', register: 'রেজিস্টার', logout: 'লগআউট',
      members: 'মেম্বার', products: 'প্রোডাক্ট', completedSales: 'মোট বিক্রি',
      newestServices: 'নতুন সার্ভিস', newestVideos: 'নতুন ভিডিও', newestProducts: 'নতুন প্রোডাক্ট',
      viewAll: 'সব দেখুন',
      noServices: 'এখনো কোনো সার্ভিস নেই। প্রথম সার্ভিসটি আপনিই পোস্ট করুন!',
      noVideos: 'এখনো কোনো ভিডিও নেই। প্রথম ভিডিওটি আপনিই পোস্ট করুন!',
      noProducts: 'এখনো কোনো প্রোডাক্ট নেই। প্রথম প্রোডাক্টটি আপনিই পোস্ট করুন!',
      noOrders: 'এখনো কোনো অর্ডার নেই।',
      noLedger: 'এখনো কোনো লেনদেন নেই।',
      noListings: 'আপনার এখনো কোনো লিস্টিং নেই।',
      noAccounts: 'এখনো কোনো অ্যাকাউন্ট নেই।',
      noWithdrawals: 'এখনো কোনো উইথড্র নেই।',
      servicesTitle: 'সার্ভিস মার্কেটপ্লেস', servicesSub: 'ভিডিও এডিটিং, ক্যাপশন লেখা, ভয়েস-ওভার, ডিজাইন — দক্ষদের সার্ভিস নিন বা নিজের সার্ভিস বিক্রি করুন।',
      videosTitle: 'ভিডিও', videosSub: 'ভালোবাসা, মোটিভেশন, মজার ভিডিও দেখুন, লাইক দিন ও নিজের ভিডিও শেয়ার করুন।',
      bazaarTitle: 'বাজার', bazaarSub: 'প্রোডাক্ট কিনুন ও বিক্রি করুন। অর্ডার সম্পূর্ণ হলে বিক্রেতা পাবেন ৯০%, প্ল্যাটফর্ম কমিশন ১০%।',
      ordersTitle: 'আমার অর্ডার', ordersSub: 'ক্রেতা ও বিক্রেতা হিসেবে আপনার সব অর্ডার।',
      walletTitle: 'ওয়ালেট', walletSub: 'ব্যালেন্স, লেনদেনের ইতিহাস ও ইনস্ট্যান্ট উইথড্র।',
      dashboardTitle: 'ড্যাশবোর্ড', dashboardSub: 'আপনার লিস্টিং, অর্ডার, ব্যালেন্স ও লেনদেন এক জায়গায়।',
      adminTitle: 'অ্যাডমিন প্যানেল', adminSub: 'প্ল্যাটফর্মের সব তথ্য — শুধুমাত্র মালিকের জন্য।',
      postService: 'সার্ভিস পোস্ট করুন', postVideo: 'ভিডিও পোস্ট করুন', postProduct: 'প্রোডাক্ট পোস্ট করুন',
      title: 'শিরোনাম', category: 'ক্যাটাগরি', price: 'দাম (৳)', description: 'বিবরণ', stock: 'স্টক',
      videoUrl: 'ভিডিও লিংক (YouTube / Facebook / TikTok)', submit: 'পোস্ট করুন',
      order: 'অর্ডার করুন', orderNow: 'অর্ডার করুন', quantity: 'পরিমাণ', delete: 'ডিলিট',
      watch: 'দেখুন', by: 'পোস্ট করেছেন', likes: 'লাইক', stockLeft: 'স্টক',
      asBuyer: 'ক্রেতা হিসেবে', asSeller: 'বিক্রেতা হিসেবে',
      pending: 'অপেক্ষমাণ', completed: 'সম্পূর্ণ', cancelled: 'বাতিল',
      markDone: 'সম্পূর্ণ করুন', cancelOrder: 'বাতিল করুন',
      balance: 'বর্তমান ব্যালেন্স', ledger: 'লেনদেনের ইতিহাস',
      withdraw: 'উইথড্র করুন', amount: 'পরিমাণ (৳)', method: 'মাধ্যম', accountNumber: 'অ্যাকাউন্ট নম্বর',
      withdrawNow: 'উইথড্র করুন', withdrawPaid: 'উইথড্র সম্পূর্ণ হয়েছে — টাকা পেইড!',
      myListings: 'আমার লিস্টিং', myOrders: 'আমার অর্ডার',
      totalMembers: 'মোট মেম্বার', totalServices: 'মোট সার্ভিস', totalVideos: 'মোট ভিডিও', totalProducts: 'মোট প্রোডাক্ট',
      totalOrders: 'মোট অর্ডার', commission: 'কমিশন আয়', totalPaidOut: 'মোট পেইড আউট',
      accounts: 'সব অ্যাকাউন্ট', allOrders: 'সব অর্ডার', allWithdrawals: 'সব উইথড্র',
      name: 'নাম', mobile: 'মোবাইল নম্বর', pin: 'পিন', pinHint: '৪–৬ সংখ্যার পিন দিন',
      loginTitle: 'লগইন করুন', registerTitle: 'নতুন অ্যাকাউন্ট খুলুন',
      noAccountQ: 'অ্যাকাউন্ট নেই?', haveAccountQ: 'অ্যাকাউন্ট আছে?',
      createAccount: 'অ্যাকাউন্ট খুলুন', signIn: 'লগইন করুন',
      loginRequired: 'এই কাজের জন্য লগইন করুন।',
      fillAll: 'সব ঘর পূরণ করুন।', invalidPin: 'পিন ৪–৬ সংখ্যার হতে হবে।',
      invalidAmount: 'সঠিক পরিমাণ দিন।', insufficient: 'ব্যালেন্স যথেষ্ট নয়।',
      invalidPrice: 'সঠিক দাম দিন।', invalidStock: 'সঠিক স্টক দিন।', invalidQty: 'পরিমাণ কমপক্ষে ১ হতে হবে।',
      invalidUrl: 'সঠিক ভিডিও লিংক দিন।',
      networkError: 'সার্ভারের সাথে সংযোগ হয়নি। আবার চেষ্টা করুন।',
      posted: 'সফলভাবে পোস্ট হয়েছে!', deleted: 'ডিলিট হয়েছে।',
      ordered: 'অর্ডার সফল হয়েছে!', orderCompleted: 'অর্ডার সম্পূর্ণ হয়েছে। বিক্রেতার ওয়ালেটে ৯০% যোগ হয়েছে।',
      orderCancelled: 'অর্ডার বাতিল হয়েছে।',
      confirmDelete: 'আপনি কি নিশ্চিতভাবে ডিলিট করতে চান?',
      confirmCancelOrder: 'অর্ডারটি বাতিল করবেন?',
      confirmCompleteOrder: 'অর্ডারটি সম্পূর্ণ করবেন? সম্পূর্ণ হলে আপনার ওয়ালেটে ৯০% যোগ হবে।',
      all: 'সবগুলো', buyer: 'ক্রেতা', seller: 'বিক্রেতা', item: 'আইটেম', total: 'মোট',
      date: 'তারিখ', status: 'অবস্থা', role: 'রোল', owner: 'মালিক', member: 'মেম্বার',
      welcomeBack: 'স্বাগতম', firstAccountNote: 'প্রথম অ্যাকাউন্টটি প্ল্যাটফর্মের মালিক (অ্যাডমিন) হবে।',
      footer: 'SAMIA.COM — সার্ভিস • ভিডিও • বাজার',
      ownItem: 'নিজের আইটেম', outOfStock: 'স্টক শেষ',
      sellerGets: 'বিক্রেতা পাবেন ৯০%'
    },
    en: {
      tagline: 'Services, videos and bazaar — everything on one platform',
      home: 'Home', services: 'Services', videos: 'Videos', bazaar: 'Bazaar', orders: 'Orders', wallet: 'Wallet',
      dashboard: 'Dashboard', admin: 'Admin', login: 'Login', register: 'Register', logout: 'Logout',
      members: 'Members', products: 'Products', completedSales: 'Total Sales',
      newestServices: 'Newest Services', newestVideos: 'Newest Videos', newestProducts: 'Newest Products',
      viewAll: 'View all',
      noServices: 'No services yet. Be the first to post one!',
      noVideos: 'No videos yet. Be the first to post one!',
      noProducts: 'No products yet. Be the first to post one!',
      noOrders: 'No orders yet.',
      noLedger: 'No transactions yet.',
      noListings: 'You have no listings yet.',
      noAccounts: 'No accounts yet.',
      noWithdrawals: 'No withdrawals yet.',
      servicesTitle: 'Services Marketplace', servicesSub: 'Video editing, caption writing, voice-over, design — hire skilled people or sell your own service.',
      videosTitle: 'Videos', videosSub: 'Watch love, motivation and funny videos, like them and share your own.',
      bazaarTitle: 'Bazaar', bazaarSub: 'Buy and sell products. On a completed order the seller gets 90%, the platform keeps 10% commission.',
      ordersTitle: 'My Orders', ordersSub: 'All your orders as buyer and as seller.',
      walletTitle: 'Wallet', walletSub: 'Balance, transaction history and instant withdrawal.',
      dashboardTitle: 'Dashboard', dashboardSub: 'Your listings, orders, balance and transactions in one place.',
      adminTitle: 'Admin Panel', adminSub: 'Everything about the platform — owner only.',
      postService: 'Post a Service', postVideo: 'Post a Video', postProduct: 'Post a Product',
      title: 'Title', category: 'Category', price: 'Price (৳)', description: 'Description', stock: 'Stock',
      videoUrl: 'Video link (YouTube / Facebook / TikTok)', submit: 'Post',
      order: 'Order', orderNow: 'Order', quantity: 'Qty', delete: 'Delete',
      watch: 'Watch', by: 'Posted by', likes: 'likes', stockLeft: 'Stock',
      asBuyer: 'As Buyer', asSeller: 'As Seller',
      pending: 'Pending', completed: 'Completed', cancelled: 'Cancelled',
      markDone: 'Mark Done', cancelOrder: 'Cancel',
      balance: 'Current Balance', ledger: 'Transaction History',
      withdraw: 'Withdraw', amount: 'Amount (৳)', method: 'Method', accountNumber: 'Account Number',
      withdrawNow: 'Withdraw', withdrawPaid: 'Withdrawal complete — money paid!',
      myListings: 'My Listings', myOrders: 'My Orders',
      totalMembers: 'Total Members', totalServices: 'Total Services', totalVideos: 'Total Videos', totalProducts: 'Total Products',
      totalOrders: 'Total Orders', commission: 'Commission Earned', totalPaidOut: 'Total Paid Out',
      accounts: 'All Accounts', allOrders: 'All Orders', allWithdrawals: 'All Withdrawals',
      name: 'Name', mobile: 'Mobile Number', pin: 'PIN', pinHint: 'Enter a 4–6 digit PIN',
      loginTitle: 'Login', registerTitle: 'Create a New Account',
      noAccountQ: "Don't have an account?", haveAccountQ: 'Already have an account?',
      createAccount: 'Create Account', signIn: 'Login',
      loginRequired: 'Please login to do this.',
      fillAll: 'Please fill in all fields.', invalidPin: 'PIN must be 4–6 digits.',
      invalidAmount: 'Please enter a valid amount.', insufficient: 'Insufficient balance.',
      invalidPrice: 'Please enter a valid price.', invalidStock: 'Please enter a valid stock.', invalidQty: 'Quantity must be at least 1.',
      invalidUrl: 'Please enter a valid video link.',
      networkError: 'Could not reach the server. Please try again.',
      posted: 'Posted successfully!', deleted: 'Deleted.',
      ordered: 'Order placed successfully!', orderCompleted: 'Order completed. 90% has been added to the seller wallet.',
      orderCancelled: 'Order cancelled.',
      confirmDelete: 'Are you sure you want to delete this?',
      confirmCancelOrder: 'Cancel this order?',
      confirmCompleteOrder: 'Complete this order? 90% will be added to your wallet.',
      all: 'All', buyer: 'Buyer', seller: 'Seller', item: 'Item', total: 'Total',
      date: 'Date', status: 'Status', role: 'Role', owner: 'Owner', member: 'Member',
      welcomeBack: 'Welcome', firstAccountNote: 'The first account created becomes the platform owner (admin).',
      footer: 'SAMIA.COM — Services • Videos • Bazaar',
      ownItem: 'Your item', outOfStock: 'Out of stock',
      sellerGets: 'Seller gets 90%'
    },
    hi: {
      tagline: 'सर्विस, वीडियो और बाज़ार — सब कुछ एक प्लेटफ़ॉर्म पर',
      home: 'होम', services: 'सर्विस', videos: 'वीडियो', bazaar: 'बाज़ार', orders: 'ऑर्डर', wallet: 'वॉलेट',
      dashboard: 'डैशबोर्ड', admin: 'एडमिन', login: 'लॉगिन', register: 'रजिस्टर', logout: 'लॉगआउट',
      members: 'मेंबर', products: 'प्रोडक्ट', completedSales: 'कुल बिक्री',
      newestServices: 'नए सर्विस', newestVideos: 'नए वीडियो', newestProducts: 'नए प्रोडक्ट',
      viewAll: 'सभी देखें',
      noServices: 'अभी कोई सर्विस नहीं है। पहला सर्विस आप ही पोस्ट करें!',
      noVideos: 'अभी कोई वीडियो नहीं है। पहला वीडियो आप ही पोस्ट करें!',
      noProducts: 'अभी कोई प्रोडक्ट नहीं है। पहला प्रोडक्ट आप ही पोस्ट करें!',
      noOrders: 'अभी कोई ऑर्डर नहीं है।',
      noLedger: 'अभी कोई लेन-देन नहीं है।',
      noListings: 'आपकी कोई लिस्टिंग नहीं है।',
      noAccounts: 'अभी कोई अकाउंट नहीं है।',
      noWithdrawals: 'अभी कोई निकासी नहीं है।',
      servicesTitle: 'सर्विस मार्केटप्लेस', servicesSub: 'वीडियो एडिटिंग, कैप्शन लेखन, वॉइस-ओवर, डिज़ाइन — कुशल लोगों से सर्विस लें या अपनी सर्विस बेचें।',
      videosTitle: 'वीडियो', videosSub: 'प्यार, मोटिवेशन और मज़ेदार वीडियो देखें, लाइक करें और अपना वीडियो शेयर करें।',
      bazaarTitle: 'बाज़ार', bazaarSub: 'प्रोडक्ट खरीदें और बेचें। ऑर्डर पूरा होने पर विक्रेता को 90% मिलेगा, प्लेटफ़ॉर्म का कमीशन 10%।',
      ordersTitle: 'मेरे ऑर्डर', ordersSub: 'खरीदार और विक्रेता के रूप में आपके सभी ऑर्डर।',
      walletTitle: 'वॉलेट', walletSub: 'बैलेंस, लेन-देन का इतिहास और तुरंत निकासी।',
      dashboardTitle: 'डैशबोर्ड', dashboardSub: 'आपकी लिस्टिंग, ऑर्डर, बैलेंस और लेन-देन एक जगह।',
      adminTitle: 'एडमिन पैनल', adminSub: 'प्लेटफ़ॉर्म की सभी जानकारी — सिर्फ़ मालिक के लिए।',
      postService: 'सर्विस पोस्ट करें', postVideo: 'वीडियो पोस्ट करें', postProduct: 'प्रोडक्ट पोस्ट करें',
      title: 'शीर्षक', category: 'श्रेणी', price: 'कीमत (৳)', description: 'विवरण', stock: 'स्टॉक',
      videoUrl: 'वीडियो लिंक (YouTube / Facebook / TikTok)', submit: 'पोस्ट करें',
      order: 'ऑर्डर करें', orderNow: 'ऑर्डर करें', quantity: 'मात्रा', delete: 'डिलीट',
      watch: 'देखें', by: 'पोस्ट किया', likes: 'लाइक', stockLeft: 'स्टॉक',
      asBuyer: 'खरीदार के रूप में', asSeller: 'विक्रेता के रूप में',
      pending: 'लंबित', completed: 'पूर्ण', cancelled: 'रद्द',
      markDone: 'पूर्ण करें', cancelOrder: 'रद्द करें',
      balance: 'वर्तमान बैलेंस', ledger: 'लेन-देन का इतिहास',
      withdraw: 'निकासी करें', amount: 'राशि (৳)', method: 'माध्यम', accountNumber: 'अकाउंट नंबर',
      withdrawNow: 'निकासी करें', withdrawPaid: 'निकासी पूरी हुई — पैसा भुगतान हो गया!',
      myListings: 'मेरी लिस्टिंग', myOrders: 'मेरे ऑर्डर',
      totalMembers: 'कुल मेंबर', totalServices: 'कुल सर्विस', totalVideos: 'कुल वीडियो', totalProducts: 'कुल प्रोडक्ट',
      totalOrders: 'कुल ऑर्डर', commission: 'कमीशन आय', totalPaidOut: 'कुल भुगतान',
      accounts: 'सभी अकाउंट', allOrders: 'सभी ऑर्डर', allWithdrawals: 'सभी निकासी',
      name: 'नाम', mobile: 'मोबाइल नंबर', pin: 'पिन', pinHint: '4–6 अंकों का पिन डालें',
      loginTitle: 'लॉगिन करें', registerTitle: 'नया अकाउंट बनाएँ',
      noAccountQ: 'अकाउंट नहीं है?', haveAccountQ: 'पहले से अकाउंट है?',
      createAccount: 'अकाउंट बनाएँ', signIn: 'लॉगिन करें',
      loginRequired: 'यह करने के लिए लॉगिन करें।',
      fillAll: 'सभी फ़ील्ड भरें।', invalidPin: 'पिन 4–6 अंकों का होना चाहिए।',
      invalidAmount: 'सही राशि डालें।', insufficient: 'बैलेंस पर्याप्त नहीं है।',
      invalidPrice: 'सही कीमत डालें।', invalidStock: 'सही स्टॉक डालें।', invalidQty: 'मात्रा कम से कम 1 होनी चाहिए।',
      invalidUrl: 'सही वीडियो लिंक डालें।',
      networkError: 'सर्वर से संपर्क नहीं हुआ। फिर से कोशिश करें।',
      posted: 'सफलतापूर्वक पोस्ट हुआ!', deleted: 'डिलीट हो गया।',
      ordered: 'ऑर्डर सफल हुआ!', orderCompleted: 'ऑर्डर पूरा हुआ। विक्रेता के वॉलेट में 90% जुड़ गया।',
      orderCancelled: 'ऑर्डर रद्द हुआ।',
      confirmDelete: 'क्या आप वाकई डिलीट करना चाहते हैं?',
      confirmCancelOrder: 'यह ऑर्डर रद्द करें?',
      confirmCompleteOrder: 'यह ऑर्डर पूरा करें? पूरा होने पर आपके वॉलेट में 90% जुड़ जाएगा।',
      all: 'सभी', buyer: 'खरीदार', seller: 'विक्रेता', item: 'आइटम', total: 'कुल',
      date: 'तारीख़', status: 'स्थिति', role: 'रोल', owner: 'मालिक', member: 'मेंबर',
      welcomeBack: 'स्वागत है', firstAccountNote: 'पहला बनाया गया अकाउंट प्लेटफ़ॉर्म का मालिक (एडमिन) होगा।',
      footer: 'SAMIA.COM — सर्विस • वीडियो • बाज़ार',
      ownItem: 'आपका आइटम', outOfStock: 'स्टॉक खत्म',
      sellerGets: 'विक्रेता को 90% मिलेगा'
    }
  };

  /* Category labels (canonical Bengali values are sent to the API) */
  var CAT_LABELS = {
    'ভিডিও এডিটিং': { bn: 'ভিডিও এডিটিং', en: 'Video Editing', hi: 'वीडियो एडिटिंग' },
    'ক্যাপশন লেখা': { bn: 'ক্যাপশন লেখা', en: 'Caption Writing', hi: 'कैप्शन लेखन' },
    'ভয়েস-ওভার': { bn: 'ভয়েস-ওভার', en: 'Voice-Over', hi: 'वॉइस-ओवर' },
    'ডিজাইন': { bn: 'ডিজাইন', en: 'Design', hi: 'डिज़ाइन' },
    'ভালোবাসা': { bn: 'ভালোবাসা', en: 'Love', hi: 'प्यार' },
    'মোটিভেশন': { bn: 'মোটিভেশন', en: 'Motivation', hi: 'मोटिवेशन' },
    'মজার': { bn: 'মজার', en: 'Funny', hi: 'मज़ेदार' },
    'ইলেকট্রনিক্স': { bn: 'ইলেকট্রনিক্স', en: 'Electronics', hi: 'इलेक्ट्रॉनिक्स' },
    'ফ্যাশন': { bn: 'ফ্যাশন', en: 'Fashion', hi: 'फ़ैशन' },
    'অন্যান্য': { bn: 'অন্যান্য', en: 'Other', hi: 'अन्य' }
  };
  var CATS = {
    services: ['ভিডিও এডিটিং', 'ক্যাপশন লেখা', 'ভয়েস-ওভার', 'ডিজাইন', 'অন্যান্য'],
    videos: ['ভালোবাসা', 'মোটিভেশন', 'মজার', 'অন্যান্য'],
    products: ['ইলেকট্রনিক্স', 'ফ্যাশন', 'অন্যান্য']
  };
  var WITHDRAW_METHODS = ['bKash', 'Nagad', 'Rocket'];
  var LOCALES = { bn: 'bn-BD', en: 'en-US', hi: 'hi-IN' };

  /* ---------------- State ---------------- */
  var state = {
    lang: localStorage.getItem('samia-lang') || 'bn',
    token: localStorage.getItem('samia-token') || null,
    account: null,
    tab: 'home',
    overview: null,
    services: [],
    videos: [],
    products: [],
    orders: null,
    dash: null,
    admin: null,
    filter: { services: '', videos: '', products: '' },
    authMode: 'login',
    showAuth: false,
    loading: false
  };
  if (I18N[state.lang] === undefined) state.lang = 'bn';

  /* ---------------- Helpers ---------------- */
  function t(key) {
    var d = I18N[state.lang] || I18N.bn;
    return d[key] !== undefined ? d[key] : (I18N.bn[key] || key);
  }
  function catLabel(v) {
    var m = CAT_LABELS[v];
    return m ? (m[state.lang] || m.bn) : v;
  }
  function locale() { return LOCALES[state.lang] || 'bn-BD'; }
  function fmtNum(n) {
    n = Number(n) || 0;
    try { return n.toLocaleString(locale()); } catch (e) { return String(n); }
  }
  function fmtMoney(n) { return '৳' + fmtNum(n); }
  function fmtDate(s) {
    if (!s) return '';
    var d = new Date(s);
    if (isNaN(d.getTime())) return String(s);
    try { return d.toLocaleDateString(locale(), { year: 'numeric', month: 'short', day: 'numeric' }); }
    catch (e) { return d.toLocaleDateString(); }
  }
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function $(sel) { return document.querySelector(sel); }
  function isOwner() { return !!(state.account && state.account.role === 'owner'); }
  function canDelete(item) {
    if (!state.account) return false;
    return isOwner() || String(item.sellerId) === String(state.account.id);
  }

  var toastTimer = null;
  function toast(msg, kind) {
    var old = $('.toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' ' + kind : '');
    el.textContent = msg;
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { if (el.parentNode) el.remove(); }, 3500);
  }

  /* ---------------- API ---------------- */
  function api(path, opts) {
    opts = opts || {};
    var headers = { 'Content-Type': 'application/json' };
    if (state.token) headers['x-session-token'] = state.token;
    return fetch(path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || (data && data.error)) {
          var err = new Error((data && data.error) || ('HTTP ' + res.status));
          err.status = res.status;
          err.data = data;
          throw err;
        }
        return data;
      });
    }).catch(function (e) {
      if (e && e.status) throw e;
      throw new Error(t('networkError'));
    });
  }

  function setSession(token, account) {
    state.token = token || null;
    state.account = account || null;
    if (token) localStorage.setItem('samia-token', token);
    else localStorage.removeItem('samia-token');
  }

  /* ---------------- Data loading ---------------- */
  function loadOverview() {
    return api('/api/overview').then(function (d) { state.overview = d; return d; });
  }
  function loadList(kind) {
    var q = state.filter[kind] ? ('?category=' + encodeURIComponent(state.filter[kind])) : '';
    return api('/api/' + kind + q).then(function (d) {
      state[kind] = (d && d.items) || [];
      return state[kind];
    });
  }
  function loadOrders() {
    return api('/api/orders').then(function (d) { state.orders = d; return d; });
  }
  function loadDashboard() {
    return api('/api/dashboard').then(function (d) { state.dash = d; return d; });
  }
  function loadAdmin() {
    return api('/api/admin/overview').then(function (d) { state.admin = d; return d; });
  }

  function refreshForTab(tab) {
    state.loading = true;
    var p;
    if (tab === 'home') p = loadOverview();
    else if (tab === 'services') p = loadList('services');
    else if (tab === 'videos') p = loadList('videos');
    else if (tab === 'bazaar') p = loadList('products');
    else if (tab === 'orders') p = loadOrders();
    else if (tab === 'wallet' || tab === 'dashboard') p = loadDashboard();
    else if (tab === 'admin') p = loadAdmin();
    else p = Promise.resolve();
    return p.catch(function (e) {
      if (e && e.status === 401) { setSession(null, null); }
      toast(e.message || t('networkError'), 'error');
    }).then(function () { state.loading = false; render(); });
  }

  /* ---------------- Rendering ---------------- */
  var app = document.getElementById('app');

  function statusClass(s) {
    return s === 'completed' ? 'completed' : (s === 'cancelled' ? 'cancelled' : 'pending');
  }
  function statusText(s) {
    return s === 'completed' ? t('completed') : (s === 'cancelled' ? t('cancelled') : t('pending'));
  }

  function serviceCard(s) {
    var own = state.account && String(s.sellerId) === String(state.account.id);
    var orderBtn = '';
    if (state.account && !own) {
      orderBtn = '<button class="btn small" data-action="order-service" data-id="' + esc(s.id) + '">' + t('orderNow') + '</button>';
    } else if (!state.account) {
      orderBtn = '<button class="btn small secondary" data-action="need-login">' + t('orderNow') + '</button>';
    } else {
      orderBtn = '<span class="chip">' + t('ownItem') + '</span>';
    }
    var delBtn = canDelete(s) ? '<button class="btn small danger" data-action="delete-item" data-kind="services" data-id="' + esc(s.id) + '">' + t('delete') + '</button>' : '';
    return '<article class="card">' +
      '<span class="chip">' + esc(catLabel(s.category)) + '</span>' +
      '<h3>' + esc(s.title) + '</h3>' +
      (s.description ? '<p class="desc">' + esc(s.description) + '</p>' : '') +
      '<div class="price">' + fmtMoney(s.price) + '</div>' +
      '<div class="meta">' + t('by') + ' ' + esc(s.sellerName || '') + ' · ' + fmtDate(s.createdAt) + '</div>' +
      '<div class="actions">' + orderBtn + delBtn + '</div>' +
      '</article>';
  }

  function videoCard(v) {
    var own = state.account && String(v.sellerId) === String(state.account.id);
    var delBtn = canDelete(v) ? '<button class="btn small danger" data-action="delete-item" data-kind="videos" data-id="' + esc(v.id) + '">' + t('delete') + '</button>' : '';
    return '<article class="card">' +
      '<span class="chip">' + esc(catLabel(v.category)) + '</span>' +
      '<h3>' + esc(v.title) + '</h3>' +
      '<div class="meta">' + t('by') + ' ' + esc(v.sellerName || '') + ' · ' + fmtDate(v.createdAt) + '</div>' +
      '<div class="actions">' +
      '<a class="btn small secondary" href="' + esc(v.url) + '" target="_blank" rel="noopener noreferrer">' + t('watch') + ' ↗</a>' +
      '<button class="like-btn" data-action="like" data-id="' + esc(v.id) + '">♥ <span data-likes-for="' + esc(v.id) + '">' + fmtNum(v.likes || 0) + '</span> ' + t('likes') + '</button>' +
      delBtn +
      '</div>' +
      '</article>';
  }

  function productCard(p) {
    var own = state.account && String(p.sellerId) === String(state.account.id);
    var out = (Number(p.stock) || 0) <= 0;
    var orderHtml = '';
    if (!state.account) {
      orderHtml = '<button class="btn small secondary" data-action="need-login">' + t('orderNow') + '</button>';
    } else if (own) {
      orderHtml = '<span class="chip">' + t('ownItem') + '</span>';
    } else if (out) {
      orderHtml = '<span class="chip">' + t('outOfStock') + '</span>';
    } else {
      orderHtml = '<input class="qty-input" type="number" min="1" max="' + esc(p.stock) + '" value="1" data-qty-for="' + esc(p.id) + '" aria-label="' + t('quantity') + '">' +
        '<button class="btn small" data-action="order-product" data-id="' + esc(p.id) + '">' + t('orderNow') + '</button>';
    }
    var delBtn = canDelete(p) ? '<button class="btn small danger" data-action="delete-item" data-kind="products" data-id="' + esc(p.id) + '">' + t('delete') + '</button>' : '';
    return '<article class="card">' +
      '<span class="chip">' + esc(catLabel(p.category)) + '</span>' +
      '<h3>' + esc(p.title) + '</h3>' +
      (p.description ? '<p class="desc">' + esc(p.description) + '</p>' : '') +
      '<div class="price">' + fmtMoney(p.price) + '</div>' +
      '<div class="meta">' + t('stockLeft') + ': ' + fmtNum(p.stock) + ' · ' + t('by') + ' ' + esc(p.sellerName || '') + ' · ' + fmtDate(p.createdAt) + '</div>' +
      '<div class="actions">' + orderHtml + delBtn + '</div>' +
      '</article>';
  }

  function orderCard(o, role) {
    var isSeller = role === 'seller';
    var btns = '';
    if (o.status === 'pending') {
      if (isSeller) {
        btns = '<button class="btn small success" data-action="complete-order" data-id="' + esc(o.id) + '">' + t('markDone') + '</button>' +
          '<button class="btn small danger" data-action="cancel-order" data-id="' + esc(o.id) + '">' + t('cancelOrder') + '</button>';
      } else {
        btns = '<button class="btn small danger" data-action="cancel-order" data-id="' + esc(o.id) + '">' + t('cancelOrder') + '</button>';
      }
    }
    return '<article class="card">' +
      '<span class="chip">' + (o.kind === 'product' ? t('bazaar') : t('services')) + '</span>' +
      '<h3>' + esc(o.title) + '</h3>' +
      '<div class="meta">' + t('buyer') + ': ' + esc(o.buyerName || '') + ' · ' + t('seller') + ': ' + esc(o.sellerName || '') + '</div>' +
      '<div class="meta">' + t('price') + ': ' + fmtMoney(o.price) + ' × ' + fmtNum(o.quantity || 1) + ' = <b>' + fmtMoney(o.total) + '</b></div>' +
      '<div class="meta">' + fmtDate(o.createdAt) + '</div>' +
      '<div><span class="status ' + statusClass(o.status) + '">' + statusText(o.status) + '</span></div>' +
      (isSeller && o.status === 'pending' ? '<div class="inline-note">' + t('sellerGets') + '</div>' : '') +
      '<div class="actions">' + btns + '</div>' +
      '</article>';
  }

  function filterBar(kind) {
    var cats = CATS[kind];
    var cur = state.filter[kind];
    var html = '<div class="filters"><button data-action="filter" data-kind="' + kind + '" data-value="" class="' + (cur === '' ? 'active' : '') + '">' + t('all') + '</button>';
    cats.forEach(function (c) {
      html += '<button data-action="filter" data-kind="' + kind + '" data-value="' + esc(c) + '" class="' + (cur === c ? 'active' : '') + '">' + esc(catLabel(c)) + '</button>';
    });
    return html + '</div>';
  }

  function categoryOptions(kind, selected) {
    return CATS[kind].map(function (c) {
      return '<option value="' + esc(c) + '"' + (c === selected ? ' selected' : '') + '>' + esc(catLabel(c)) + '</option>';
    }).join('');
  }

  function postForm(kind) {
    if (!state.account) {
      return '<div class="form-card"><p class="inline-note">' + t('loginRequired') + '</p>' +
        '<button class="btn" data-action="open-auth">' + t('login') + '</button></div>';
    }
    if (kind === 'services') {
      return '<form class="form-card" data-form="service"><h3>' + t('postService') + '</h3>' +
        '<div class="field"><label>' + t('title') + '</label><input name="title" required maxlength="120"></div>' +
        '<div class="form-row"><div class="field"><label>' + t('category') + '</label><select name="category">' + categoryOptions('services') + '</select></div>' +
        '<div class="field"><label>' + t('price') + '</label><input name="price" type="number" min="0" step="1" required></div></div>' +
        '<div class="field"><label>' + t('description') + '</label><textarea name="description" maxlength="1000"></textarea></div>' +
        '<button class="btn" type="submit">' + t('submit') + '</button></form>';
    }
    if (kind === 'videos') {
      return '<form class="form-card" data-form="video"><h3>' + t('postVideo') + '</h3>' +
        '<div class="field"><label>' + t('title') + '</label><input name="title" required maxlength="120"></div>' +
        '<div class="form-row"><div class="field"><label>' + t('category') + '</label><select name="category">' + categoryOptions('videos') + '</select></div></div>' +
        '<div class="field"><label>' + t('videoUrl') + '</label><input name="url" type="url" required placeholder="https://"></div>' +
        '<button class="btn" type="submit">' + t('submit') + '</button></form>';
    }
    return '<form class="form-card" data-form="product"><h3>' + t('postProduct') + '</h3>' +
      '<div class="field"><label>' + t('title') + '</label><input name="title" required maxlength="120"></div>' +
      '<div class="form-row"><div class="field"><label>' + t('category') + '</label><select name="category">' + categoryOptions('products') + '</select></div>' +
      '<div class="field"><label>' + t('price') + '</label><input name="price" type="number" min="0" step="1" required></div>' +
      '<div class="field"><label>' + t('stock') + '</label><input name="stock" type="number" min="0" step="1" required></div></div>' +
      '<div class="field"><label>' + t('description') + '</label><textarea name="description" maxlength="1000"></textarea></div>' +
      '<button class="btn" type="submit">' + t('submit') + '</button></form>';
  }

  function homeView() {
    var o = state.overview || {};
    var stats = [
      [fmtNum(o.members || 0), t('members')],
      [fmtNum(o.serviceCount || 0), t('services')],
      [fmtNum(o.videoCount || 0), t('videos')],
      [fmtNum(o.productCount || 0), t('products')],
      [fmtNum(o.orders || 0), t('orders')],
      [fmtMoney(o.completedSales || 0), t('completedSales')]
    ];
    var html = '<section class="hero">' +
      '<img class="banner-img" src="samia-banner.png" alt="SAMIA.COM">' +
      '<div class="globe-wrap" aria-hidden="true"><div class="globe-track"><div class="globe-half"></div><div class="globe-half"></div></div></div>' +
      '</section>' +
      '<section class="hero-text"><h1>SAMIA.COM</h1><p>' + t('tagline') + '</p></section>' +
      '<div class="container"><div class="view">' +
      '<div class="stats">' + stats.map(function (s) {
        return '<div class="stat"><div class="num">' + esc(s[0]) + '</div><div class="lbl">' + esc(s[1]) + '</div></div>';
      }).join('') + '</div>';

    var svcs = (o.newServices || []).slice(0, 6);
    var vids = (o.newVideos || []).slice(0, 6);
    var prods = (o.newProducts || []).slice(0, 6);

    html += '<h2 class="section-title">' + t('newestServices') + '</h2>';
    html += svcs.length ? '<div class="grid">' + svcs.map(serviceCard).join('') + '</div>' : '<div class="empty">' + t('noServices') + '</div>';
    html += '<p><button class="btn secondary small" data-action="goto" data-tab="services">' + t('viewAll') + ' →</button></p>';

    html += '<h2 class="section-title">' + t('newestVideos') + '</h2>';
    html += vids.length ? '<div class="grid">' + vids.map(videoCard).join('') + '</div>' : '<div class="empty">' + t('noVideos') + '</div>';
    html += '<p><button class="btn secondary small" data-action="goto" data-tab="videos">' + t('viewAll') + ' →</button></p>';

    html += '<h2 class="section-title">' + t('newestProducts') + '</h2>';
    html += prods.length ? '<div class="grid">' + prods.map(productCard).join('') + '</div>' : '<div class="empty">' + t('noProducts') + '</div>';
    html += '<p><button class="btn secondary small" data-action="goto" data-tab="bazaar">' + t('viewAll') + ' →</button></p>';

    html += '<div class="footer">' + t('footer') + '</div></div></div>';
    return html;
  }

  function servicesView() {
    return '<div class="container"><div class="view">' +
      '<div class="band band-services"><h2>' + t('servicesTitle') + '</h2><p>' + t('servicesSub') + '</p></div>' +
      postForm('services') + filterBar('services') +
      (state.services.length ? '<div class="grid">' + state.services.map(serviceCard).join('') + '</div>' : '<div class="empty">' + t('noServices') + '</div>') +
      '</div></div>';
  }

  function videosView() {
    return '<div class="container"><div class="view">' +
      '<div class="band band-videos"><h2>' + t('videosTitle') + '</h2><p>' + t('videosSub') + '</p></div>' +
      postForm('videos') + filterBar('videos') +
      (state.videos.length ? '<div class="grid">' + state.videos.map(videoCard).join('') + '</div>' : '<div class="empty">' + t('noVideos') + '</div>') +
      '</div></div>';
  }

  function bazaarView() {
    return '<div class="container"><div class="view">' +
      '<div class="band band-bazaar"><h2>' + t('bazaarTitle') + '</h2><p>' + t('bazaarSub') + '</p></div>' +
      postForm('products') + filterBar('products') +
      (state.products.length ? '<div class="grid">' + state.products.map(productCard).join('') + '</div>' : '<div class="empty">' + t('noProducts') + '</div>') +
      '</div></div>';
  }

  function ordersView() {
    if (!state.account) {
      return '<div class="container"><div class="view"><div class="band band-orders"><h2>' + t('ordersTitle') + '</h2><p>' + t('ordersSub') + '</p></div>' +
        '<div class="empty">' + t('loginRequired') + '</div><p style="text-align:center"><button class="btn" data-action="open-auth">' + t('login') + '</button></p></div></div>';
    }
    var o = state.orders || { asBuyer: [], asSeller: [] };
    var html = '<div class="container"><div class="view">' +
      '<div class="band band-orders"><h2>' + t('ordersTitle') + '</h2><p>' + t('ordersSub') + '</p></div>' +
      '<h2 class="section-title">' + t('asBuyer') + '</h2>' +
      ((o.asBuyer || []).length ? '<div class="grid">' + o.asBuyer.map(function (x) { return orderCard(x, 'buyer'); }).join('') + '</div>' : '<div class="empty">' + t('noOrders') + '</div>') +
      '<h2 class="section-title">' + t('asSeller') + '</h2>' +
      ((o.asSeller || []).length ? '<div class="grid">' + o.asSeller.map(function (x) { return orderCard(x, 'seller'); }).join('') + '</div>' : '<div class="empty">' + t('noOrders') + '</div>') +
      '</div></div>';
    return html;
  }

  function ledgerList(ledger) {
    if (!ledger || !ledger.length) return '<div class="empty">' + t('noLedger') + '</div>';
    return '<ul class="ledger">' + ledger.map(function (e) {
      var amt = Number(e.amount) || 0;
      var cls = amt >= 0 ? 'plus' : 'minus';
      var sign = amt >= 0 ? '+' : '−';
      return '<li><div><div class="note">' + esc(e.note || '') + '</div><div class="date">' + fmtDate(e.createdAt) + ' · ' + esc(e.type || '') + '</div></div>' +
        '<div class="amt ' + cls + '">' + sign + fmtMoney(Math.abs(amt)) + '</div></li>';
    }).join('') + '</ul>';
  }

  function walletView() {
    if (!state.account) {
      return '<div class="container"><div class="view"><div class="band band-wallet"><h2>' + t('walletTitle') + '</h2><p>' + t('walletSub') + '</p></div>' +
        '<div class="empty">' + t('loginRequired') + '</div><p style="text-align:center"><button class="btn" data-action="open-auth">' + t('login') + '</button></p></div></div>';
    }
    var d = state.dash || {};
    return '<div class="container"><div class="view">' +
      '<div class="band band-wallet"><h2>' + t('walletTitle') + '</h2><p>' + t('walletSub') + '</p></div>' +
      '<div class="balance-card"><div class="bal-lbl">' + t('balance') + '</div><div class="bal-num">' + fmtMoney(d.balance || 0) + '</div></div>' +
      '<form class="form-card" data-form="withdraw"><h3>' + t('withdraw') + '</h3>' +
      '<div class="form-row"><div class="field"><label>' + t('amount') + '</label><input name="amount" type="number" min="1" step="1" required></div>' +
      '<div class="field"><label>' + t('method') + '</label><select name="method">' + WITHDRAW_METHODS.map(function (m) { return '<option value="' + m + '">' + m + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="field"><label>' + t('accountNumber') + '</label><input name="accountNumber" required maxlength="30" placeholder="01XXXXXXXXX"></div>' +
      '<button class="btn" type="submit">' + t('withdrawNow') + '</button></form>' +
      '<h2 class="section-title">' + t('ledger') + '</h2>' + ledgerList(d.ledger) +
      '</div></div>';
  }

  function dashboardView() {
    if (!state.account) {
      return '<div class="container"><div class="view"><div class="band band-dashboard"><h2>' + t('dashboardTitle') + '</h2><p>' + t('dashboardSub') + '</p></div>' +
        '<div class="empty">' + t('loginRequired') + '</div><p style="text-align:center"><button class="btn" data-action="open-auth">' + t('login') + '</button></p></div></div>';
    }
    var d = state.dash || {};
    var listings = d.listings || { services: [], videos: [], products: [] };
    var all = []
      .concat((listings.services || []).map(serviceCard))
      .concat((listings.videos || []).map(videoCard))
      .concat((listings.products || []).map(productCard));
    return '<div class="container"><div class="view">' +
      '<div class="band band-dashboard"><h2>' + t('dashboardTitle') + '</h2><p>' + t('dashboardSub') + '</p></div>' +
      '<div class="balance-card"><div class="bal-lbl">' + t('balance') + '</div><div class="bal-num">' + fmtMoney(d.balance || 0) + '</div></div>' +
      '<h2 class="section-title">' + t('myListings') + '</h2>' +
      (all.length ? '<div class="grid">' + all.join('') + '</div>' : '<div class="empty">' + t('noListings') + '</div>') +
      '<h2 class="section-title">' + t('myOrders') + ' — ' + t('asBuyer') + '</h2>' +
      (((d.asBuyer || []).length) ? '<div class="grid">' + d.asBuyer.map(function (x) { return orderCard(x, 'buyer'); }).join('') + '</div>' : '<div class="empty">' + t('noOrders') + '</div>') +
      '<h2 class="section-title">' + t('myOrders') + ' — ' + t('asSeller') + '</h2>' +
      (((d.asSeller || []).length) ? '<div class="grid">' + d.asSeller.map(function (x) { return orderCard(x, 'seller'); }).join('') + '</div>' : '<div class="empty">' + t('noOrders') + '</div>') +
      '<h2 class="section-title">' + t('ledger') + '</h2>' + ledgerList(d.ledger) +
      '</div></div>';
  }

  function adminView() {
    if (!isOwner()) {
      return '<div class="container"><div class="view"><div class="empty">' + t('loginRequired') + '</div></div></div>';
    }
    var a = state.admin || {};
    var tot = a.totals || {};
    var stats = [
      [fmtNum(tot.members || 0), t('totalMembers')],
      [fmtNum(tot.services || 0), t('totalServices')],
      [fmtNum(tot.videos || 0), t('totalVideos')],
      [fmtNum(tot.products || 0), t('totalProducts')],
      [fmtNum(tot.orders || 0), t('totalOrders')],
      [fmtMoney(tot.completedSales || 0), t('completedSales')],
      [fmtMoney(tot.commission || 0), t('commission')],
      [fmtMoney(tot.totalPaidOut || 0), t('totalPaidOut')]
    ];
    var accounts = a.accounts || [];
    var orders = a.orders || [];
    var withdrawals = a.withdrawals || [];
    var html = '<div class="container"><div class="view">' +
      '<div class="band band-admin"><h2>' + t('adminTitle') + '</h2><p>' + t('adminSub') + '</p></div>' +
      '<div class="stats">' + stats.map(function (s) {
        return '<div class="stat"><div class="num">' + esc(s[0]) + '</div><div class="lbl">' + esc(s[1]) + '</div></div>';
      }).join('') + '</div>' +
      '<h2 class="section-title">' + t('accounts') + '</h2>' +
      (accounts.length ? '<div class="table-wrap"><table><thead><tr><th>' + t('name') + '</th><th>' + t('mobile') + '</th><th>' + t('role') + '</th><th>' + t('balance') + '</th><th>' + t('date') + '</th></tr></thead><tbody>' +
        accounts.map(function (ac) {
          return '<tr><td>' + esc(ac.name) + '</td><td>' + esc(ac.mobile) + '</td><td>' + (ac.role === 'owner' ? t('owner') : t('member')) + '</td><td>' + fmtMoney(ac.balance || 0) + '</td><td>' + fmtDate(ac.createdAt) + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="empty">' + t('noAccounts') + '</div>') +
      '<h2 class="section-title">' + t('allOrders') + '</h2>' +
      (orders.length ? '<div class="table-wrap"><table><thead><tr><th>' + t('item') + '</th><th>' + t('buyer') + '</th><th>' + t('seller') + '</th><th>' + t('total') + '</th><th>' + t('status') + '</th><th>' + t('date') + '</th></tr></thead><tbody>' +
        orders.map(function (o) {
          return '<tr><td>' + esc(o.title) + '</td><td>' + esc(o.buyerName || '') + '</td><td>' + esc(o.sellerName || '') + '</td><td>' + fmtMoney(o.total) + '</td><td><span class="status ' + statusClass(o.status) + '">' + statusText(o.status) + '</span></td><td>' + fmtDate(o.createdAt) + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="empty">' + t('noOrders') + '</div>') +
      '<h2 class="section-title">' + t('allWithdrawals') + '</h2>' +
      (withdrawals.length ? '<div class="table-wrap"><table><thead><tr><th>' + t('amount') + '</th><th>' + t('method') + '</th><th>' + t('accountNumber') + '</th><th>' + t('status') + '</th><th>' + t('date') + '</th></tr></thead><tbody>' +
        withdrawals.map(function (w) {
          return '<tr><td>' + fmtMoney(w.amount) + '</td><td>' + esc(w.method) + '</td><td>' + esc(w.accountNumber) + '</td><td><span class="status ' + statusClass(w.status) + '">' + esc(w.status) + '</span></td><td>' + fmtDate(w.createdAt) + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="empty">' + t('noWithdrawals') + '</div>') +
      '</div></div>';
    return html;
  }

  function authModal() {
    if (!state.showAuth) return '';
    var isLogin = state.authMode === 'login';
    return '<div class="modal-backdrop" data-action="backdrop">' +
      '<div class="modal" role="dialog" aria-modal="true">' +
      '<button class="close-x" data-action="close-auth" aria-label="×">×</button>' +
      '<h2>' + (isLogin ? t('loginTitle') : t('registerTitle')) + '</h2>' +
      '<form data-form="auth">' +
      (isLogin ? '' : '<div class="field"><label>' + t('name') + '</label><input name="name" required maxlength="80" autocomplete="name"></div>') +
      '<div class="field"><label>' + t('mobile') + '</label><input name="mobile" type="tel" required maxlength="20" autocomplete="tel" placeholder="01XXXXXXXXX"></div>' +
      '<div class="field"><label>' + t('pin') + '</label><input name="pin" type="password" inputmode="numeric" required minlength="4" maxlength="6" autocomplete="current-password"><div class="hint">' + t('pinHint') + '</div></div>' +
      (isLogin ? '' : '<p class="inline-note">' + t('firstAccountNote') + '</p>') +
      '<button class="btn" type="submit" style="width:100%">' + (isLogin ? t('signIn') : t('createAccount')) + '</button>' +
      '</form>' +
      '<p style="text-align:center;margin-top:14px">' + (isLogin ? t('noAccountQ') : t('haveAccountQ')) + ' ' +
      '<button class="link-btn" data-action="toggle-auth-mode">' + (isLogin ? t('register') : t('login')) + '</button></p>' +
      '</div></div>';
  }

  function render() {
    document.documentElement.lang = state.lang;
    var topRight;
    if (state.account) {
      topRight = '<span class="user-chip">👤 ' + esc(state.account.name) + (isOwner() ? ' 👑' : '') + '</span>' +
        '<button class="btn small ghost" data-action="goto" data-tab="dashboard">' + t('dashboard') + '</button>' +
        (isOwner() ? '<button class="btn small ghost" data-action="goto" data-tab="admin">' + t('admin') + '</button>' : '') +
        '<button class="btn small secondary" data-action="logout">' + t('logout') + '</button>';
    } else {
      topRight = '<button class="btn small" data-action="open-auth">' + t('login') + '</button>';
    }
    var tabs = ['home', 'services', 'videos', 'bazaar', 'orders', 'wallet'];
    var viewHtml;
    if (state.tab === 'home') viewHtml = homeView();
    else if (state.tab === 'services') viewHtml = servicesView();
    else if (state.tab === 'videos') viewHtml = videosView();
    else if (state.tab === 'bazaar') viewHtml = bazaarView();
    else if (state.tab === 'orders') viewHtml = ordersView();
    else if (state.tab === 'wallet') viewHtml = walletView();
    else if (state.tab === 'dashboard') viewHtml = dashboardView();
    else if (state.tab === 'admin') viewHtml = adminView();
    else viewHtml = homeView();

    app.innerHTML =
      '<header class="topbar">' +
      '<a class="logo" href="#" data-action="goto" data-tab="home">SAMIA<span>.COM</span></a>' +
      '<div class="lang-switch" role="group" aria-label="Language">' +
      '<button data-action="set-lang" data-lang="bn" class="' + (state.lang === 'bn' ? 'active' : '') + '">বাংলা</button>' +
      '<button data-action="set-lang" data-lang="en" class="' + (state.lang === 'en' ? 'active' : '') + '">English</button>' +
      '<button data-action="set-lang" data-lang="hi" class="' + (state.lang === 'hi' ? 'active' : '') + '">हिन्दी</button>' +
      '</div>' +
      '<div class="topbar-spacer"></div>' + topRight +
      '</header>' +
      '<nav class="tabs">' + tabs.map(function (tab) {
        return '<button data-action="goto" data-tab="' + tab + '" class="' + (state.tab === tab ? 'active' : '') + '">' + t(tab) + '</button>';
      }).join('') + '</nav>' +
      '<main>' + viewHtml + '</main>' +
      authModal();
  }

  /* ---------------- Actions ---------------- */
  function goto(tab) {
    if (tab === 'admin' && !isOwner()) { toast(t('loginRequired'), 'error'); return; }
    state.tab = tab;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshForTab(tab);
  }

  function needLogin() {
    state.authMode = 'login';
    state.showAuth = true;
    render();
  }

  function doAuth(form) {
    var fd = new FormData(form);
    var mobile = String(fd.get('mobile') || '').trim();
    var pin = String(fd.get('pin') || '').trim();
    if (state.authMode === 'login') {
      if (!mobile || !pin) { toast(t('fillAll'), 'error'); return; }
    } else {
      var name = String(fd.get('name') || '').trim();
      if (!name || !mobile || !pin) { toast(t('fillAll'), 'error'); return; }
    }
    if (!/^\d{4,6}$/.test(pin)) { toast(t('invalidPin'), 'error'); return; }
    var body = { mobile: mobile, pin: pin };
    var path = '/api/login';
    if (state.authMode === 'register') { path = '/api/register'; body.name = String(fd.get('name') || '').trim(); }
    api(path, { method: 'POST', body: body }).then(function (d) {
      setSession(d.token, d.account);
      state.showAuth = false;
      toast(t('welcomeBack') + ', ' + (d.account ? d.account.name : ''), 'success');
      render();
      refreshForTab(state.tab);
    }).catch(function (e) { toast(e.message || t('networkError'), 'error'); });
  }

  function submitPost(kind, form) {
    var fd = new FormData(form);
    var title = String(fd.get('title') || '').trim();
    var category = String(fd.get('category') || '');
    if (!title) { toast(t('fillAll'), 'error'); return; }
    if (kind === 'services') {
      var price = parseInt(fd.get('price'), 10);
      if (isNaN(price) || price < 0) { toast(t('invalidPrice'), 'error'); return; }
      api('/api/services', { method: 'POST', body: { title: title, category: category, price: price, description: String(fd.get('description') || '').trim() } })
        .then(function () { toast(t('posted'), 'success'); form.reset(); refreshForTab('services'); })
        .catch(function (e) { toast(e.message || t('networkError'), 'error'); });
    } else if (kind === 'videos') {
      var url = String(fd.get('url') || '').trim();
      if (!/^https?:\/\//i.test(url)) { toast(t('invalidUrl'), 'error'); return; }
      api('/api/videos', { method: 'POST', body: { title: title, category: category, url: url } })
        .then(function () { toast(t('posted'), 'success'); form.reset(); refreshForTab('videos'); })
        .catch(function (e) { toast(e.message || t('networkError'), 'error'); });
    } else {
      var pPrice = parseInt(fd.get('price'), 10);
      var stock = parseInt(fd.get('stock'), 10);
      if (isNaN(pPrice) || pPrice < 0) { toast(t('invalidPrice'), 'error'); return; }
      if (isNaN(stock) || stock < 0) { toast(t('invalidStock'), 'error'); return; }
      api('/api/products', { method: 'POST', body: { title: title, category: category, price: pPrice, stock: stock, description: String(fd.get('description') || '').trim() } })
        .then(function () { toast(t('posted'), 'success'); form.reset(); refreshForTab('bazaar'); })
        .catch(function (e) { toast(e.message || t('networkError'), 'error'); });
    }
  }

  function submitWithdraw(form) {
    var fd = new FormData(form);
    var amount = parseInt(fd.get('amount'), 10);
    var method = String(fd.get('method') || '');
    var accountNumber = String(fd.get('accountNumber') || '').trim();
    if (isNaN(amount) || amount <= 0) { toast(t('invalidAmount'), 'error'); return; }
    if (!accountNumber) { toast(t('fillAll'), 'error'); return; }
    if (state.dash && amount > (state.dash.balance || 0)) { toast(t('insufficient'), 'error'); return; }
    api('/api/withdraw', { method: 'POST', body: { amount: amount, method: method, accountNumber: accountNumber } })
      .then(function () { toast(t('withdrawPaid'), 'success'); form.reset(); refreshForTab('wallet'); })
      .catch(function (e) { toast(e.message || t('networkError'), 'error'); });
  }

  /* Event delegation */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    if (action === 'goto') {
      ev.preventDefault();
      goto(el.getAttribute('data-tab'));
    } else if (action === 'set-lang') {
      state.lang = el.getAttribute('data-lang');
      localStorage.setItem('samia-lang', state.lang);
      render();
    } else if (action === 'open-auth') {
      state.authMode = 'login';
      state.showAuth = true;
      render();
    } else if (action === 'close-auth') {
      state.showAuth = false;
      render();
    } else if (action === 'backdrop') {
      if (ev.target === el) { state.showAuth = false; render(); }
    } else if (action === 'toggle-auth-mode') {
      state.authMode = state.authMode === 'login' ? 'register' : 'login';
      render();
    } else if (action === 'logout') {
      api('/api/logout', { method: 'POST' }).catch(function () { /* logout is best-effort */ })
        .then(function () {
          setSession(null, null);
          state.orders = null; state.dash = null; state.admin = null;
          if (state.tab === 'orders' || state.tab === 'wallet' || state.tab === 'dashboard' || state.tab === 'admin') state.tab = 'home';
          render();
          refreshForTab(state.tab);
        });
    } else if (action === 'need-login') {
      needLogin();
    } else if (action === 'filter') {
      state.filter[el.getAttribute('data-kind')] = el.getAttribute('data-value');
      refreshForTab(state.tab);
    } else if (action === 'like') {
      var id = el.getAttribute('data-id');
      api('/api/videos/' + encodeURIComponent(id) + '/like', { method: 'POST' }).then(function (d) {
        var span = document.querySelector('[data-likes-for="' + CSS.escape(id) + '"]');
        if (span && d && d.likes !== undefined) span.textContent = fmtNum(d.likes);
        el.classList.remove('pop');
        void el.offsetWidth; /* restart animation */
        el.classList.add('pop');
        var v = state.videos.find(function (x) { return String(x.id) === String(id); });
        if (v && d && d.likes !== undefined) v.likes = d.likes;
      }).catch(function (e) { toast(e.message || t('networkError'), 'error'); });
    } else if (action === 'order-service') {
      if (!state.account) { needLogin(); return; }
      api('/api/orders', { method: 'POST', body: { kind: 'service', itemId: el.getAttribute('data-id'), quantity: 1 } })
        .then(function () { toast(t('ordered'), 'success'); goto('orders'); })
        .catch(function (e) { toast(e.message || t('networkError'), 'error'); });
    } else if (action === 'order-product') {
      if (!state.account) { needLogin(); return; }
      var id2 = el.getAttribute('data-id');
      var qtyInput = document.querySelector('[data-qty-for="' + CSS.escape(id2) + '"]');
      var qty = qtyInput ? parseInt(qtyInput.value, 10) : 1;
      if (isNaN(qty) || qty < 1) { toast(t('invalidQty'), 'error'); return; }
      api('/api/orders', { method: 'POST', body: { kind: 'product', itemId: id2, quantity: qty } })
        .then(function () { toast(t('ordered'), 'success'); goto('orders'); })
        .catch(function (e) { toast(e.message || t('networkError'), 'error'); });
    } else if (action === 'delete-item') {
      if (!window.confirm(t('confirmDelete'))) return;
      var kind = el.getAttribute('data-kind');
      var delId = el.getAttribute('data-id');
      api('/api/' + kind + '/' + encodeURIComponent(delId), { method: 'DELETE' })
        .then(function () { toast(t('deleted'), 'success'); refreshForTab(state.tab); })
        .catch(function (e) { toast(e.message || t('networkError'), 'error'); });
    } else if (action === 'complete-order') {
      if (!window.confirm(t('confirmCompleteOrder'))) return;
      api('/api/orders/' + encodeURIComponent(el.getAttribute('data-id')) + '/complete', { method: 'POST' })
        .then(function () { toast(t('orderCompleted'), 'success'); refreshForTab(state.tab); })
        .catch(function (e) { toast(e.message || t('networkError'), 'error'); });
    } else if (action === 'cancel-order') {
      if (!window.confirm(t('confirmCancelOrder'))) return;
      api('/api/orders/' + encodeURIComponent(el.getAttribute('data-id')) + '/cancel', { method: 'POST' })
        .then(function () { toast(t('orderCancelled'), 'success'); refreshForTab(state.tab); })
        .catch(function (e) { toast(e.message || t('networkError'), 'error'); });
    }
  });

  document.addEventListener('submit', function (ev) {
    var form = ev.target;
    if (!form || !form.getAttribute('data-form')) return;
    ev.preventDefault();
    var kind = form.getAttribute('data-form');
    if (kind === 'auth') doAuth(form);
    else if (kind === 'service') submitPost('services', form);
    else if (kind === 'video') submitPost('videos', form);
    else if (kind === 'product') submitPost('products', form);
    else if (kind === 'withdraw') submitWithdraw(form);
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && state.showAuth) { state.showAuth = false; render(); }
  });

  /* ---------------- Boot ---------------- */
  render();
  if (state.token) {
    api('/api/session').then(function (d) {
      if (d && d.account) { state.account = d.account; render(); }
      else { setSession(null, null); render(); }
    }).catch(function () { /* offline / backend not up yet: keep token, stay logged-out view */ });
  }
  refreshForTab('home');
})();
