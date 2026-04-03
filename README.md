# FlavourEscape

Static recipe site (HTML/CSS/JS) with demo content for Indian dishes—biryani, kadhi chawal, mango cheesecake, dal makhani, and more. Minimal UI: Inter typography, sticky nav, soft cards, accessible forms, light/dark theme.

Set your name in the footer by editing **`SITE_AUTHOR`** in `js/app.js`.

## Run locally

**Option A — double-click `serve.bat`** in this folder.

**Option B — one command**

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Then open **[http://127.0.0.1:8765/](http://127.0.0.1:8765/)** in your browser (use this exact address; `localhost` can sometimes misbehave with IPv6).

If nothing loads, check that Python 3 is installed (`python --version`) and that no other app is using the same port.

## Structure

- `index.html` — home  
- `recipes.html`, `tags.html`, `tag-template.html` — browse & filter  
- `recipe-biryani.html`, `recipe-kadhi.html`, `recipe-cheesecake.html`, `recipe-chocolate-churros.html`, `recipe-jalebi.html`, `recipe-rose-rasmalai.html`, `recipe-onion-pakora.html`, `recipe-kandi-gosht.html`, `recipe-dal-makhani.html`, `recipe-chicken-lollipop.html`, `recipe-tandoori-chicken.html`, `recipe-honey-chilli-chicken.html` — one page per dish (Pinterest CDN + local photos: `assets/recipes/honey-chilli-chicken.png`, `mango-cheesecake.png`)  
- `single-recipe.html` — redirects to chicken biryani for old links  
- `about.html`, `contact.html` — info and contact form  
- `css/main.css` — main styles  
- `js/app.js` — nav toggle, theme toggle, footer year, site author name  
- `assets/` — images and favicon  

No build step; open files directly or serve over HTTP as above.

### Recipe images

**Chocolate churros** from [Pinterest pin 1074249317386362479](https://in.pinterest.com/pin/1074249317386362479/). **Rose rasmalai** from [Pinterest pin 9922061672054331](https://in.pinterest.com/pin/9922061672054331/). **Jalebi** image from [Pinterest pin 594123375888376044](https://in.pinterest.com/pin/594123375888376044/). **Onion pakora** from [Pinterest pin 216946907034318320](https://in.pinterest.com/pin/216946907034318320/). **Kandi Gosht** image from [Pinterest pin 348888302405458444](https://in.pinterest.com/pin/348888302405458444/) (if Pinterest shows a different photo than expected, replace the `i.pinimg.com` URLs on `recipe-kandi-gosht.html` and listing cards). **Dal makhani** from [Pinterest pin 4996249581318598](https://in.pinterest.com/pin/4996249581318598/). Some other dishes use **Pinterest** CDN (`i.pinimg.com`) from pins you chose: [chicken lollipop pin](https://in.pinterest.com/pin/53972895530345255/), [tandoori / chicken kabab pin](https://in.pinterest.com/pin/137500594869101254/), [kadhi chawal (Times Food)](https://pin.it/50bZq6nqX). **Honey chilli chicken** and **mango cheesecake** use your photos: `assets/recipes/honey-chilli-chicken.png`, `assets/recipes/mango-cheesecake.png`.
