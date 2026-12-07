const fs = require('fs');
const path = 'd:/Test Next.JS/frontend/app/Lastest_Food/page.tsx';

let content = fs.readFileSync(path, 'utf8');

// 1. Replace currentMeta definition
content = content.replace(
  /const currentMeta =\s+LATEST_CATEGORY_META\[selectedCategory\] \|\| LATEST_CATEGORY_META\.all;/g,
  `const { t, isKhmer } = useLanguage();
  const currentMetaEn = LATEST_CATEGORY_META[selectedCategory] || LATEST_CATEGORY_META.all;
  const currentMetaKh = LATEST_CATEGORY_META_KH[selectedCategory] || LATEST_CATEGORY_META_KH.all;
  const currentMetaLabel = isKhmer ? currentMetaKh.label : currentMetaEn.label;
  const currentMetaDesc = isKhmer ? currentMetaKh.description : currentMetaEn.description;`
);

// 2. Replace Hero banner strings
content = content.replace(
  '<span>Fresh From The Kitchen</span>',
  '<span>{isKhmer ? "ស្រស់ៗពីផ្ទះបាយ" : "Fresh From The Kitchen"}</span>'
);
content = content.replace(
  'NEW RELEASES',
  '{isKhmer ? "មុខម្ហូបថ្មី" : "NEW RELEASES"}'
);
content = content.replace(
  '{currentMeta.label}',
  '{currentMetaLabel}'
);
content = content.replace(
  '{currentMeta.description}',
  '{currentMetaDesc}'
);
content = content.replace(
  'Total Latest',
  '{isKhmer ? "មុខម្ហូបថ្មីសរុប" : "Total Latest"}'
);
content = content.replace(
  '{LATEST_FOOD_ITEMS.length} Dishes',
  '{LATEST_FOOD_ITEMS.length} {isKhmer ? "មុខ" : "Dishes"}'
);
content = content.replace(
  '>\n                    Showing\n                  </div>',
  '>\n                    {isKhmer ? "កំពុងបង្ហាញ" : "Showing"}\n                  </div>'
);
content = content.replace(
  '>\r\n                    Showing\r\n                  </div>',
  '>\r\n                    {isKhmer ? "កំពុងបង្ហាញ" : "Showing"}\r\n                  </div>'
);

// 3. Category loop labels (both mobile & desktop)
content = content.replace(
  /<span>\{meta\.label\}<\/span>/g,
  '<span>{isKhmer ? (LATEST_CATEGORY_META_KH[key]?.label || meta.label) : meta.label}</span>'
);

// 4. Sidebar strings
content = content.replace(
  'Latest Categories',
  '{isKhmer ? "ប្រភេទមុខម្ហូបថ្មីៗ" : "Latest Categories"}'
);
content = content.replace(
  'Filter our newest menu additions by section',
  '{isKhmer ? "ត្រងបញ្ជីមុខម្ហូបថ្មីៗតាមផ្នែក" : "Filter our newest menu additions by section"}'
);
content = content.replace(
  '<span>Instant Ordering</span>',
  '<span>{isKhmer ? "កុម្ម៉ង់ភ្លាមៗ" : "Instant Ordering"}</span>'
);
content = content.replace(
  '<h4 className="text-sm font-bold">Free Delivery Over $35</h4>',
  '<h4 className="text-sm font-bold">{isKhmer ? "ដឹកជញ្ជូនឥតគិតថ្លៃលើសពី $35" : "Free Delivery Over $35"}</h4>'
);
content = content.replace(
  'Click <b>Add</b> on any fresh dish to order directly with live bill updates and free delivery discounts!',
  '{isKhmer ? "ចុច បញ្ចូល លើមុខម្ហូបស្រស់ៗដើម្បីកុម្ម៉ង់ផ្ទាល់ជាមួយការបញ្ចុះតម្លៃ!" : "Click Add on any fresh dish to order directly with live bill updates and free delivery discounts!"}'
);

// 5. Search & Filters
content = content.replace(
  'placeholder="Search latest dishes, ingredients, tags..."',
  'placeholder={isKhmer ? "ស្វែងរកមុខម្ហូបថ្មីៗ គ្រឿងផ្សំ..." : "Search latest dishes, ingredients, tags..."}'
);
content = content.replace(
  '>Clear</button>',
  '>{isKhmer ? "សម្អាត" : "Clear"}</button>'
);
content = content.replace(
  '<span>Veg Only</span>',
  '<span>{isKhmer ? "បួសប៉ុណ្ណោះ" : "Veg Only"}</span>'
);
content = content.replace(
  '<span>New Only</span>',
  '<span>{isKhmer ? "ថ្មីៗប៉ុណ្ណោះ" : "New Only"}</span>'
);
content = content.replace(
  '<option value="featured">Sort: Featured</option>',
  '<option value="featured">{isKhmer ? "តម្រៀប៖ ពិសេស" : "Sort: Featured"}</option>'
);
content = content.replace(
  '<option value="rating">Highest Rated</option>',
  '<option value="rating">{isKhmer ? "ការវាយតម្លៃខ្ពស់បំផុត" : "Highest Rated"}</option>'
);
content = content.replace(
  '<option value="price-asc">Price: Low to High</option>',
  '<option value="price-asc">{isKhmer ? "តម្លៃ៖ ទាបទៅខ្ពស់" : "Price: Low to High"}</option>'
);
content = content.replace(
  '<option value="price-desc">Price: High to Low</option>',
  '<option value="price-desc">{isKhmer ? "តម្លៃ៖ ខ្ពស់ទៅទាប" : "Price: High to Low"}</option>'
);

// 6. Toast & Empty state
content = content.replace(
  'Added <strong>{lastAddedItem}</strong> to order!',
  '{isKhmer ? "បានបញ្ចូលមុខម្ហូបទៅក្នុងការកុម្ម៉ង់!" : <>Added <strong>{lastAddedItem}</strong> to order!</>}'
);
content = content.replace(
  'No dishes found',
  '{isKhmer ? "រកមិនឃើញមុខម្ហូបទេ" : "No dishes found"}'
);
content = content.replace(
  'We couldn&apos;t find any latest dishes matching &quot;{searchQuery}&quot; in this category.',
  '{isKhmer ? "យើងរកមិនឃើញមុខម្ហូបថ្មីណាដែលត្រូវនឹងការស្វែងរករបស់អ្នកក្នុងប្រភេទនេះទេ។" : <>We couldn&apos;t find any latest dishes matching &quot;{searchQuery}&quot; in this category.</>}'
);
content = content.replace(
  'Reset all filters',
  '{isKhmer ? "កំណត់តម្រងឡើងវិញ" : "Reset all filters"}'
);

fs.writeFileSync('C:/Users/ROG/.gemini/antigravity/brain/7833f311-8e14-4bfd-b0f6-09eac27ba33a/scratch/new_latest.tsx', content, 'utf8');
console.log('Successfully updated Lastest_Food/page.tsx');
