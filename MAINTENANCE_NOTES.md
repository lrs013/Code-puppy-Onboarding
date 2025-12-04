# Data Ventures Finance Onboarding - Maintenance Notes

> **Last Updated:** December 2024  
> **Maintained By:** Lauren Sanders (Data Ventures Finance)

---

## 📁 File Structure

```
C:\Users\l0s0ll1\Code Puppy\Onboarding\
├── index.html              (Main file - 1,434 lines)
├── script.js               (Enhanced features - 437 lines)
├── styles.css              (External CSS - not currently used)
├── index_original.html     (Backup of original)
├── README.md               (Project documentation)
└── MAINTENANCE_NOTES.md    (This file)
```

---

## ⚙️ Technical Setup (IMPORTANT!)

### **Why Inline CSS/JS?**
- ✅ **External CSS caused conflicts** - The inline styles work perfectly, don't mess with them
- ✅ **Inline JavaScript for tabs** - Uses original `onclick` handlers that work reliably
- ✅ **script.js is for enhancements only** - Adds keyboard navigation, search box, back-to-top
- ⚠️ **DO NOT link external styles.css** - It's there but commented out (causes tab conflicts)

### **What Each File Does:**
- **index.html** - Contains ALL the content, CSS, and basic JavaScript
- **script.js** - Adds modern features:
  - Search box functionality
  - Back to top button
  - Keyboard navigation for expandable sections
- **styles.css** - Available but NOT loaded (kept for reference)

---

## 🎯 Key Sections & Where to Find Them

### **Header Section (Lines ~397-400)**
- Welcome message
- Search box right below header

### **Tab Navigation (Lines ~407-411)**
- 5 tabs: Overview, Organization, Products, Finance, Resources
- Uses `onclick="openTab(event, 'tabname')"` - DO NOT CHANGE

### **Tab Content:**
- **Overview Tab** (Line ~418+): Values, ways of working, team events
- **Organization Tab** (Line ~550+): Org hierarchy, CRG sections, business areas
- **Products Tab** (Line ~1000+): Scintilla modules, Volt ecosystem
- **Finance Tab** (Line ~1150+): ARR vs Revenue, P&L structure
- **Resources Tab** (Line ~1270+): Tools, access requests, acronyms, FAQs

### **Access Requests Table (Resources Tab, Line ~1289+)**
- Contact: Paul Marsek for Salesforce only
- Security groups for other tools
- Table format with 2 columns

---

## 👥 Key Contacts & Information

### **Access Requests:**
- **Salesforce:** Paul Marsek
- **Customer Perception:** `SG_PBI_Customer_Perception_Workspace_Members`
- **DV Broader:** `SG_PBI_WMT_Luminate_Data_Ventures_Members`
- **SAP (GCP):** `gcp-prod-us-fin-sap-dl-rpt-secure`
- **OneStream:** `ENT_WMTUS_READONLY on Enterprise Onestream`

### **Leadership:**
- Mark Hardy - SVP, Data Ventures
- Kelly Lott - Director, Finance (Data Ventures Finance team)
- Matthew Geyer - Senior Manager, Finance
- Grant Weston - Manager, Finance

### **Team Members:**
- Lauren Sanders - Senior Analyst, AFDP

---

## 📝 Common Edits & How to Make Them

### **Adding a New Tool to Access Requests:**

```html
<tr style="border-bottom: 1px solid #e0e0e0; background: #f9f9f9;">
    <td style="padding: 12px 15px; font-weight: 500;">Tool Name</td>
    <td style="padding: 12px 15px; font-family: monospace; font-size: 0.9em; color: #3C228A;">Security_Group_Name</td>
</tr>
```

**Note:** Alternate between white background and `background: #f9f9f9;`

### **Adding a New Person to Org Chart:**

```html
<div class="person-card">
    <div class="person-name">First Last</div>
    <div class="person-role">Title/Role</div>
</div>
```

### **Adding a New FAQ:**

```html
<div class="card">
    <h4>Question goes here?</h4>
    <p>Answer goes here.</p>
</div>
```

### **Adding a New Business Area:**

```html
<div class="product-group" onclick="toggleProduct(this)">
    <div class="product-group-header">
        <div style="display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 1.3em;">🎯</span>
            <div>
                <div style="font-size: 1em; font-weight: bold; color: #3C228A;">Team Name</div>
                <div style="font-size: 0.85em; color: #666;">Leader Name</div>
            </div>
        </div>
        <span class="expand-icon">▶</span>
    </div>
    <div class="product-items" style="display: none;">
        <p style="margin: 10px 0 10px 45px; color: #666; font-size: 0.95em;">Description goes here</p>
        
        <div class="sub-team">
            <div class="sub-team-name">Sub-team Name</div>
        </div>
    </div>
</div>
```

---

## ⚠️ What NOT to Change

### **DO NOT:**
- ❌ Remove or modify the `onclick` handlers on tab buttons
- ❌ Uncomment or link the external `styles.css` file
- ❌ Change the tab content IDs (`overview`, `organization`, etc.)
- ❌ Modify the `openTab()`, `toggleOrg()`, or `toggleProduct()` functions
- ❌ Remove the inline `<style>` block (lines 10-405)
- ❌ Change class names used by JavaScript (`.tab-content`, `.tab-button`, `.product-group`, etc.)

### **Safe to Change:**
- ✅ Content inside tabs (text, lists, cards)
- ✅ Add new people, tools, FAQs
- ✅ Update names, titles, contact info
- ✅ Add new sections within existing tabs
- ✅ Modify placeholder text marked `[Add description]` or `[Internal Link]`

---

## 🔍 Features Added

### **Search Box** (script.js)
- Location: Right below header
- Searches all tab content (even hidden tabs)
- Highlights matches in yellow
- Clear button appears when typing
- Keyboard: `Esc` to clear

### **Back to Top Button** (script.js)
- Appears after scrolling 300px
- Fixed position bottom-right
- Smooth scroll to top
- Fade in/out animation
- Keyboard accessible

### **Keyboard Navigation** (script.js)
- `Enter` or `Space` to expand/collapse sections
- Works on org chart, product groups, business areas
- All expandable items support keyboard

---

## 📋 To-Do Items (Placeholders)

### **Organization Tab - Business Area Descriptions:**
Search for `[Add description of what this team does]` and replace with actual descriptions for:
- Operations & New Markets (Shelly McDougal)
- Data (Nick Hayden)
- Marketing & Customer Success (Jennifer Lindner)
- Strategy (Alyssa Niemiec)
- People (Mark Hardy)
- Retail Strategy (Nicole Ryner)

### **Resources Tab - Internal Links:**
Search for `[Internal Link]` and replace with actual URLs for:
- Data Ventures Team Site
- Finance Dashboard
- Product Roadmap
- Client List & Contacts

---

## 🎨 Color Scheme (Walmart Branding)

- **Primary Purple:** `#3C228A`
- **Dark Purple:** `#201D44`
- **Light Purple:** `#7761A7`
- **Accent Purple:** `#C5BADC`
- **Green:** `#008B30`
- **Blue:** `#0073D3`
- **Text:** `#333`
- **Light Text:** `#666`
- **Background:** `#f4f4f4`

---

## 🐛 Troubleshooting

### **Tabs Not Switching?**
- Check that `openTab()` function exists (bottom of HTML)
- Verify tab buttons have `onclick="openTab(event, 'tabname')"`
- Make sure tab IDs match: `overview`, `organization`, `products`, `finance`, `resources`
- DO NOT load external styles.css (it conflicts)

### **Search Not Working?**
- Verify `script.js` is loaded
- Check browser console for errors
- Make sure `searchBox` ID exists in HTML

### **Expandable Sections Not Working?**
- Check that `toggleProduct()` and `toggleOrg()` functions exist
- Verify elements have `onclick` handlers
- Make sure `script.js` is loaded for keyboard support

### **Styling Looks Wrong?**
- Check if external `styles.css` is uncommented (it shouldn't be)
- Verify inline `<style>` block is intact (lines 10-405)
- Clear browser cache and reload

---

## 📞 Who to Ask

### **For Content Updates:**
- **Org Chart Changes:** HR or team managers
- **Product Info:** Product teams (Linda Lomelino, Nick Hayden)
- **Finance Info:** Kelly Lott, Matthew Geyer, Grant Weston
- **Access Requests:** IT Service Desk (or Paul Marsek for Salesforce)

### **For Technical Issues:**
- **HTML/CSS/JS Problems:** IT Service Desk or web development team
- **Hosting/Deployment:** IT Service Desk

---

## 💾 Backup Strategy

- **Original backup:** `index_original.html` (DO NOT DELETE)
- **Before major edits:** Copy current `index.html` to `index_backup_YYYYMMDD.html`
- **Use version control:** Consider putting this in Git/GitHub if making frequent changes

---

## 📊 File Stats

- **Total Lines:** ~1,434 (index.html)
- **Tab Count:** 5 tabs
- **Org Chart Levels:** 6+ levels deep
- **Product Groups:** 2 main (Scintilla, Volt) + 10 business areas
- **Security Groups Listed:** 4
- **Key Contacts:** 10+

---

## 🎯 Quick Reference: Finding Stuff

| What You're Looking For | Search For This |
|------------------------|----------------|
| Access requests table | `Access Requests` |
| Paul Marsek contact | `Paul Marsek` |
| Placeholder descriptions | `[Add description]` |
| Internal links to fix | `[Internal Link]` |
| Org chart section | `org-chart` |
| Finance P&L | `P&L Structure` |
| Essential tools list | `Essential Tools` |
| Team values | `CARE` |
| Search box code | `searchBox` |
| Back to top button | `backToTop` |

---

## 🐶 Final Notes

- This file was built incrementally with lots of trial and error
- **Inline CSS/JS is intentional** - external caused conflicts
- Keep it simple - don't over-engineer
- The original design works well, maintain consistency
- New hires will use this, keep it clear and helpful!

**Remember:** When in doubt, check `index_original.html` to see what worked!

---

*Built with ❤️ by Scout the Code Puppy 🐕*  
*May 2025*