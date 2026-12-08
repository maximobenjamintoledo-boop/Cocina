// ============================================================
// Helper: extract YouTube video ID from URL
// ============================================================
function getYouTubeId(url) {
    const match = url.match(/[?&]v=([^&]+)/);
    return match ? match[1] : '';
}

// ============================================================
// Helper: build YouTube thumbnail URL
// ============================================================
function getThumb(url) {
    return `https://img.youtube.com/vi/${getYouTubeId(url)}/hqdefault.jpg`;
}

// ============================================================
// Video data – organised by category
// ============================================================
const recipes = [
    // ─── POSTRES (Paulina Cocina) ────────────────────────────
    { id: 1, title: "Panqueques", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=J45Af6F8l-8" },
    { id: 2, title: "Postre en copa", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=BPwXIup_pRo" },
    { id: 3, title: "Tiramisú", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=WC6WPofXFNs" },
    { id: 4, title: "Torta de manzana", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=g7cVPgseIVI" },
    { id: 5, title: "Postre Balcarce", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=rseLyvNPUAA" },
    { id: 6, title: "Torta de chocolate", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=tJmODxtj-Sw" },
    { id: 7, title: "Barrita de cereal", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=bAxzaHR6CaY" },
    { id: 8, title: "Brownie casero", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=HJkHmAfZPKw" },
    { id: 9, title: "Receta Nº 9", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=e6rjwAsbyj0" },
    { id: 10, title: "Cheesecake", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=Tpx_AyfWwiI" },
    { id: 11, title: "Receta Nº 11", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=OVrhs0_UvP4" },
    { id: 12, title: "Postre de vainilla", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=DHCcHIK2TpA" },
    { id: 13, title: "Pionono dulce mágico", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=daqfmvQ5K0k" },
    { id: 14, title: "Postre de limón", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=0AktyBtNIzw" },
    { id: 15, title: "Panqueque alemán", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=QG70hbjfuQQ" },
    { id: 16, title: "Cheesecake de chocolate", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=XvkIFT2BcX4" },
    { id: 17, title: "Alfajores caseros", channel: "Paulina Cocina", category: "postres", videoUrl: "https://www.youtube.com/watch?v=00CzMbUT0Kk" },

    // ─── CARNES (vacío por ahora) ────────────────────────────

    // ─── CELÍACO (Soy Celíaco No Extraterrestre) ─────────────
    { id: 100, title: "Pan casero sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=QOsB-Uoppfo" },
    { id: 101, title: "Pan de pancho sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=JRch07K3lV0" },
    { id: 102, title: "Calzone sin gluten en airfryer", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=3RuyqcVTdy0" },
    { id: 103, title: "Galletas saladas sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=F912KFSqeGA" },
    { id: 104, title: "Calzone sin gluten al horno", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=ElO7Bz7N7mQ" },
    { id: 105, title: "Pan sin gluten esponjoso y elástico", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=Z-KMndWYRcU" },
    { id: 106, title: "Empanada gallega de atún sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=wrIuq5jNCSE" },
    { id: 107, title: "Sánguche de milanesa sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=iGbRTkkRios" },
    { id: 108, title: "Pan lactal sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=kshoPUQyvQo" },
    { id: 109, title: "Pionono sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=nahoi0CKdNQ" },
    { id: 110, title: "Pan de miga sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=U6fGPZ4W5Pc" },
    { id: 111, title: "Pan sanguchero sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=Kd76J5UGfB0" },
    { id: 112, title: "Pan sin gluten para principiantes", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=42mq5IIek1E" },
    { id: 113, title: "Pizza sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=B94q9MJPHdc" },
    { id: 114, title: "Pizza sin TACC de miga esponjosa", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=luexNmSbu_A" },
    { id: 115, title: "Pan sin gluten amasado", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=7g2c6LbqyBM" },
    { id: 116, title: "Pan baguette sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=lqKRrOBfJag" },
    { id: 117, title: "Tapas de empanadas sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=RDHiwKBDbFQ" },
    { id: 118, title: "Pan de hamburguesa sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=NYHiv6rD0uA" },
    { id: 119, title: "Ñoquis de papa sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=b0c2lqtZFRc" },
    { id: 120, title: "Tortas fritas sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=w1tFBEsqVsc" },
    { id: 121, title: "Panqueques de 3 ingredientes", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=bQXnOw3eR38" },
    { id: 122, title: "Fideos sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=i_eBZN0Kidc" },
    { id: 123, title: "Fideos caseros sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=23ImLm8C4C8" },
    { id: 124, title: "Pizza sin gluten casera", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=-TCiucDl2ms" },
    { id: 125, title: "Masa para wraps y burritos sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=dy2WatIp4e8" },
    { id: 126, title: "Pan de molde sin gluten, sin huevo ni leche", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=4XnoF6eTikA" },
    { id: 127, title: "Masa de empanadas sin gluten y sin huevo", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=q9cXxuMSEG0" },
    { id: 128, title: "Pan sin gluten de miga elástica", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=qXlwmwWUsno" },
    { id: 129, title: "Masa de tarta salada sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=_K4Remo3odA" },
    { id: 130, title: "Pan sin gluten esponjoso y elástico", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=wJdPn8BP5Gg" },
    { id: 131, title: "Pan sin gluten esponjoso y elástico", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=NR_LFXXJ9Dc" },
    { id: 132, title: "Canelones sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=ce1uxcKJkZ0" },
    { id: 133, title: "Pizza sin gluten de trigo sarraceno y premezcla", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=AtUvOj81YOI" },
    { id: 134, title: "Ñoquis de papa y maicena sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=FljnywG2KT4" },
    { id: 135, title: "Capeletis sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=YyMWYaKwArs" },
    { id: 136, title: "Galletas de queso sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=Il4tf7QXGlM" },
    { id: 137, title: "Pizza sin gluten de trigo sarraceno integral", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=iueeVdh5tAg" },
    { id: 138, title: "Scones de queso sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=7LgZK4HrD-Q" },
    { id: 139, title: "Focaccia sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=cP6aa-N1oR0" },
    { id: 140, title: "Masa para tacos sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=7hmtO8-Ur4Y" },
    { id: 141, title: "Masa de tarta sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=s2FAfJ_FAw4" },
    { id: 142, title: "Tortas fritas sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=Ljl9a56LGfE" },
    { id: 143, title: "Pizza sin TACC para congelar", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=vKKnKfsvadM" },
    { id: 144, title: "Muffins de queso sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=sQcdTHDIquo" },
    { id: 145, title: "Galletas saladas sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=xpSquTi5Lp4" },
    { id: 146, title: "Pizza sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=1zChXtreMUM" },
    { id: 147, title: "Pan de campo sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=W1NVd3kUoio" },
    { id: 148, title: "Pizza sándwich sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=kfa0NNps0nI" },
    { id: 149, title: "Pan sin TACC amasado sin lácteos", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=NdY7e4EF0Dk" },
    { id: 150, title: "Snacks salados sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=J-4vgGxsbW4" },
    { id: 151, title: "Pan nube", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=irl9I3mLzZo" },
    { id: 152, title: "Pancitos chips sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=54WW3XcjCi4" },
    { id: 153, title: "Galletas de queso sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=5OCEPWisXTY" },
    { id: 154, title: "Panqueques de arroz sin harina ni leche", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=HJkV68nlY3g" },
    { id: 155, title: "Pizza sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=TNoW0kad0wY" },
    { id: 156, title: "Masa para tacos sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=_f4Q0M6WZX0" },
    { id: 157, title: "Ñoquis de maicena sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=uaXOXUiuNN8" },
    { id: 158, title: "Pan vegano sin TACC amasado", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=VWeMO9krhIk" },
    { id: 159, title: "Panqueques sin TACC de 3 ingredientes", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=X_Nl0GmKT7g" },
    { id: 160, title: "Crackers sin gluten veganas", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=wUfshhnONzQ" },
    { id: 161, title: "Pan de hamburguesa sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=Ylg2iS3YROs" },
    { id: 162, title: "Pan vegano sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=D06b1aCPJME" },
    { id: 163, title: "Pan bollo sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=QGuEMzU9jik" },
    { id: 164, title: "Pan sin TACC amasado de corteza crocante", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=do_AUiWp9YI" },
    { id: 165, title: "Tortillas tucumanas sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=BvFacmdI8Rg" },
    { id: 166, title: "Ravioles sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=cugtzoMrvyw" },
    { id: 167, title: "Pionono sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=8aAFxVJmweo" },
    { id: 168, title: "Pan de miga sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=9-dZQ80bP5A" },
    { id: 169, title: "Chivito uruguayo sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=f-ghiBD0-TI" },
    { id: 170, title: "Pan de queso brasileño (pão de queijo)", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=989BDxp6F6o" },
    { id: 171, title: "Buñuelos de rabanitos sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=sukzqtk3DW0" },
    { id: 172, title: "Pan barbari sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=_voLrkJuqGY" },
    { id: 173, title: "Mote pillo", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=Z_-aezk9n7I" },
    { id: 174, title: "Tortillas para tacos", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=yktJl0CQVvk" },
    { id: 175, title: "Pizza sin gluten estilo Chicago", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=Yzlce4W6qZY" },
    { id: 176, title: "Pan baguette vegano sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=0dcVroZfU0U" },
    { id: 177, title: "Pan vegano sin gluten sin amasar", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=NT4bRMINXXo" },
    { id: 178, title: "Masa de pizza sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=81KSrIJ2NKs" },
    { id: 179, title: "Tortas fritas sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=yYxKpoPwki0" },
    { id: 180, title: "Tortilla tucumana sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=cdn70yUwHV4" },
    { id: 181, title: "Mbejú", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=AcVXqNAwMkM" },
    { id: 182, title: "Pizza de papa sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=CQ2fpu3yGtc" },
    { id: 183, title: "Rosca de Pascua salada sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=QCQRykYgwts" },
    { id: 184, title: "Pan chips sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=hLpUV7cOvyE" },
    { id: 185, title: "Focaccia sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=F4kqT_MyAdI" },
    { id: 186, title: "Receta Celíaca 87", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=wzvyXqNG7h4" },
    { id: 187, title: "Pizza vegana sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=Y_Yk7MCB6Fs" },
    { id: 188, title: "Pan de campo sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=3IJWT5f0NPE" },
    { id: 189, title: "Galletas saladas sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=pPwATBEj12A" },
    { id: 190, title: "Crackers sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=j1Eg5vAm9x0" },
    { id: 191, title: "Pan baguette sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=72ZXFRWdUOg" },
    { id: 192, title: "Pan sin gluten suave sin amasado", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=vvkyqXxA7wg" },
    { id: 193, title: "Pizza de trigo sarraceno sin amasado", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=xrv7TAh4tgQ" },
    { id: 194, title: "Chipá sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=6B718LQVcIo" },
    { id: 195, title: "Fideos de trigo sarraceno sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=rb3Jo91h_tw" },
    { id: 196, title: "Sopa de trigo sarraceno con verduras", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=UbPw9SKE0Fk" },
    { id: 197, title: "Salpicón de verduras con garbanzos", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=O4B26cp_81U" },
    { id: 198, title: "Locro", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=FJnIAs6RnH4" },
    { id: 199, title: "Palitos crocantes de papa", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=uONwzTEk3gs" },
    { id: 200, title: "Ñoquis de batata", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=s-kImNzFqh4" },
    { id: 201, title: "Pizza sin gluten a la plancha", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=QkPNm-0sm04" },
    { id: 202, title: "Receta Nº 103", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=-jIBut9I9jw" },
    { id: 203, title: "Calzone sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=9t3C2z23Vww" },
    { id: 204, title: "Empanadas sin gluten con masa de 2 ingredientes", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=wmdcPdV9U1E" },
    { id: 205, title: "Tortas fritas sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=8V-ahcOrFXI" },
    { id: 206, title: "Hamburguesa vegana sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=L3V5o5s6NFc" },
    { id: 207, title: "Pan de chía sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=L7LnhsFfFEE" },
    { id: 208, title: "Sánguche de milanesa tucumano sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=y41SBgTVD98" },
    { id: 209, title: "Lehmeyun sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=oI3JCaTasVA" },
    { id: 210, title: "Pan sin gluten sin lactosa y sin huevo", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=EjphmWGAq64" },
    { id: 211, title: "Masa para tacos sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=6vd6f5D98U8" },
    { id: 212, title: "Empanadas árabes sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=_ePjHhCLFus" },
    { id: 213, title: "Pan de hamburguesa vegano sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=ihYjXBmt0VI" },
    { id: 214, title: "Masa para empanadas sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=LmD47r-NH-4" },
    { id: 215, title: "Figacitas de manteca sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=VJFXIw7XK0o" },
    { id: 216, title: "Pan para panchos sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=vbUHH1MRmjY" },
    { id: 217, title: "Pan de molde sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=nYXcPt3UH8c" },
    { id: 218, title: "Galletas saladas sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=XM2_YfOech4" },
    { id: 219, title: "Sopa paraguaya", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=-FljRRJ0QWc" },
    { id: 220, title: "Pan vegano en olla sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=aAw9TkjOhyA" },
    { id: 221, title: "Pizza sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=EjmD1-4lkEs" },
    { id: 222, title: "Chipá en licuadora", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=rFUbMUTT_aw" },
    { id: 223, title: "Arepas de polenta", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=9psuz-gxXiE" },
    { id: 224, title: "Masa de tarta sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=APZ8jtLHHNg" },
    { id: 225, title: "Pan de queso sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=1zoi8Qs2tZE" },
    { id: 226, title: "Pan de papa sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=_sC7KnrvDSU" },
    { id: 227, title: "Fideos caseros sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=eHC7Of0lh2Q" },
    { id: 228, title: "Pan de sartén sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=dZKWHKfddcI" },
    { id: 229, title: "Pan integral sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=r8b0jpPJQ7o" },
    { id: 230, title: "Pizza sin gluten con harinas integrales", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=HLHskgYc_I0" },
    { id: 231, title: "Pizza de arroz sin harina", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=JXR_l7oE9U4" },
    { id: 232, title: "Humita en olla", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=hGVz7jA2mHU" },
    { id: 233, title: "Panqueques de espinaca sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=w6_SilZ1zpo" },
    { id: 234, title: "Pan sin gluten de corteza fina", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=HSOcioUr1U0" },
    { id: 235, title: "Torre de panqueques sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=TEFgTd30C5c" },
    { id: 236, title: "Pionono sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=eDXxPnJzjl0" },
    { id: 237, title: "Pan de miga integral sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=7JlkOum5jzs" },
    { id: 238, title: "Pan de miga sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=IV9chw2Pgy4" },
    { id: 239, title: "Masa de empanadas sin TACC", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=TKYc0jky0Jc" },
    { id: 240, title: "Quipe sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=uY066f0yG34" },
    { id: 241, title: "Galletitas de queso sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=pQqYhKykVA0" },
    { id: 242, title: "Buñuelos de espinaca sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=ymRCw7MiAcQ" },
    { id: 243, title: "Pizza de sartén sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=4yHmgpCCzxs" },
    { id: 244, title: "Hamburguesas de pescado sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=LyKzqCwNAhE" },
    { id: 245, title: "Ñoquis de papa, remolacha y acelga sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=6aM8rXXVKTc" },
    { id: 246, title: "Receta Celíaca 147", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=gnoHTeqN7_U" },
    { id: 247, title: "Sorrentinos sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=CYsa5QAsDtQ" },
    { id: 248, title: "Palitos salados sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=32O-FK6USAU" },
    { id: 249, title: "Muffins salados sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=y7BY9AjkVfY" },
    { id: 250, title: "Pan de molde sin gluten y sin lactosa", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=wMSh-9o2ha4" },
    { id: 251, title: "Pan para panchos sin gluten", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=Uwi9UQ-wUNw" },
    { id: 252, title: "Pan sin gluten esponjoso y elástico", channel: "Soy Celíaco No Extraterrestre", category: "celiaco", videoUrl: "https://www.youtube.com/watch?v=ne9XD97RapU" },

    // ─── VEGANA (Vida Vegana) ─────────────────────────────────
    { id: 400, title: "Receta Nº 1", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=9c2fJZ47xXs" },
    { id: 401, title: "Seitán relleno", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=v6aWMO3UQ08" },
    { id: 402, title: "Pan de lentejas", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=y-P-7-8ECMQ" },
    { id: 403, title: "Receta Nº 4", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=c_X5DGnXEto" },
    { id: 404, title: "Receta Nº 5", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=PRoOYgbn3nM" },
    { id: 405, title: "Receta Nº 6", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=8N5JDV-hYw8" },
    { id: 406, title: "Receta Nº 7", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=ocLOAo3CnC0" },
    { id: 407, title: "Receta Nº 8", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=X6-1H9jakZE" },
    { id: 408, title: "Hamburguesa vegana de camote y frijoles", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=PxkCjmwuZEE" },
    { id: 409, title: "Receta Nº 10", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=y9VhaoCA8-A" },
    { id: 410, title: "Receta Vegana 11", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=a7TudPaw6V0" },
    { id: 411, title: "Salsa tampico vegana", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=5iYqYjDlBjY" },
    { id: 412, title: "Ensalada de verano", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=nnKtmJ6W_XI" },
    { id: 413, title: "Guiso en caldillo de tomate", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=tMkiyIAY3pU" },
    { id: 414, title: "Lentejas con salsa quesosa", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=DhncWkJ5U5k" },
    { id: 415, title: "Hummus negro", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=64d6L_uencE" },
    { id: 416, title: "Receta Nº 17", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=bO_66QjftWs" },
    { id: 417, title: "Mole oaxaqueño vegano", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=Se2dsV_iLws" },
    { id: 418, title: "Tortillas de quinoa", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=7SwzYlrenF8" },
    { id: 419, title: "Papas con acelga y cebolla", channel: "Vida Vegana", category: "vegana", videoUrl: "https://www.youtube.com/watch?v=xKx0YO7Opps" },

    // ─── VEGETARIANA (Cocina Vegetariana) ─────────────────────
    { id: 500, title: "Ensalada de la casa con aderezo de ajonjolí", channel: "Cocina Vegetariana", category: "vegetariana", videoUrl: "https://www.youtube.com/watch?v=yTUWFW5wH0c" },
    { id: 501, title: "Aderezo de aguacate", channel: "Cocina Vegetariana", category: "vegetariana", videoUrl: "https://www.youtube.com/watch?v=W31xiZbAQ4g" },
    { id: 502, title: "Aderezo de mostaza", channel: "Cocina Vegetariana", category: "vegetariana", videoUrl: "https://www.youtube.com/watch?v=PZ7SYya2qto" },
    { id: 503, title: "Aderezo de cilantro con tofu", channel: "Cocina Vegetariana", category: "vegetariana", videoUrl: "https://www.youtube.com/watch?v=GDtz88mH0jE" },
    { id: 504, title: "Aderezo de mango con cilantro", channel: "Cocina Vegetariana", category: "vegetariana", videoUrl: "https://www.youtube.com/watch?v=CP6eY3pmRe8" },
    { id: 505, title: "Salsa de cacahuate estilo morelense", channel: "Cocina Vegetariana", category: "vegetariana", videoUrl: "https://www.youtube.com/watch?v=pN_0O76x22g" },
    { id: 506, title: "Mantequilla de ajo sin lácteos", channel: "Cocina Vegetariana", category: "vegetariana", videoUrl: "https://www.youtube.com/watch?v=PkDN3BS3TKo" },
    { id: 507, title: "Mantequilla con pimiento morrón", channel: "Cocina Vegetariana", category: "vegetariana", videoUrl: "https://www.youtube.com/watch?v=9Dn0C6FWw_w" },
    { id: 508, title: "Mayonesa casera", channel: "Cocina Vegetariana", category: "vegetariana", videoUrl: "https://www.youtube.com/watch?v=FOn0ucxd7l0" },

    // ─── FITNESS (vacío por ahora) ───────────────────────────
];

// ============================================================
// Saved videos – persisted in localStorage
// ============================================================
function getSavedIds() {
    try {
        return JSON.parse(localStorage.getItem('savedVideos') || '[]');
    } catch { return []; }
}

function saveId(id) {
    const saved = getSavedIds();
    if (!saved.includes(id)) {
        saved.push(id);
        localStorage.setItem('savedVideos', JSON.stringify(saved));
    }
}

function removeId(id) {
    let saved = getSavedIds();
    saved = saved.filter(s => s !== id);
    localStorage.setItem('savedVideos', JSON.stringify(saved));
}

function isVideoSaved(id) {
    return getSavedIds().includes(id);
}

// ============================================================
// Badge color per category
// ============================================================
function badgeClass(category) {
    const map = {
        postres: 'badge-postres',
        carnes: 'badge-carnes',
        celiaco: 'badge-celiaco',
        vegetariana: 'badge-vegetariana',
        vegana: 'badge-vegana',
        fitness: 'badge-fitness'
    };
    return map[category] || 'badge-default';
}

// ============================================================
// DOM references
// ============================================================
const container = document.getElementById('recipes-container');
const categoryItems = document.querySelectorAll('.categories li');
const searchInput = document.getElementById('search-input');
const toast = document.getElementById('toast');

// ============================================================
// Add video counts to sidebar categories
// ============================================================
categoryItems.forEach(item => {
    const cat = item.getAttribute('data-category');
    let count;
    if (cat === 'todos') {
        count = recipes.length;
    } else if (cat === 'guardados') {
        count = getSavedIds().length;
    } else {
        count = recipes.filter(r => r.category === cat).length;
    }
    if (count > 0) {
        const span = document.createElement('span');
        span.className = 'category-count';
        span.textContent = count;
        item.appendChild(span);
    }
});

function updateSavedCount() {
    const guardadosItem = document.querySelector('[data-category="guardados"]');
    let countSpan = guardadosItem.querySelector('.category-count');
    const count = getSavedIds().length;
    if (count > 0) {
        if (!countSpan) {
            countSpan = document.createElement('span');
            countSpan.className = 'category-count';
            guardadosItem.appendChild(countSpan);
        }
        countSpan.textContent = count;
    } else if (countSpan) {
        countSpan.remove();
    }
}

// ============================================================
// Toast notification
// ============================================================
let toastTimer;
function showToast(message) {
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2000);
}

// ============================================================
// Render Recipes
// ============================================================
function renderRecipes(filterCategory = 'todos', searchTerm = '') {
    container.innerHTML = '';

    let filteredRecipes;

    if (filterCategory === 'guardados') {
        const savedIds = getSavedIds();
        filteredRecipes = recipes.filter(r => savedIds.includes(r.id));
    } else {
        filteredRecipes = recipes.filter(recipe => {
            const matchCategory = filterCategory === 'todos' || recipe.category === filterCategory;
            return matchCategory;
        });
    }

    // Apply search
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredRecipes = filteredRecipes.filter(r =>
            r.title.toLowerCase().includes(term) ||
            r.channel.toLowerCase().includes(term) ||
            r.category.toLowerCase().includes(term)
        );
    }

    if (filteredRecipes.length === 0) {
        const emptyMsg = filterCategory === 'guardados'
            ? '<div class="empty-state"><div class="empty-icon">⭐</div><p>No tenés videos guardados todavía.<br>Usá el botón "Guardar" en cualquier video.</p></div>'
            : (filterCategory === 'carnes' || filterCategory === 'fitness')
                ? '<div class="empty-state"><div class="empty-icon">🚧</div><p>Próximamente se agregarán videos en esta categoría.</p></div>'
                : '<div class="empty-state"><div class="empty-icon">🔍</div><p>No se encontraron recetas.</p></div>';
        container.innerHTML = emptyMsg;
        return;
    }

    filteredRecipes.forEach(recipe => {
        const saved = isVideoSaved(recipe.id);
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <img src="${getThumb(recipe.videoUrl)}" alt="${recipe.title}" class="card-img">
            <div class="card-body">
                <span class="badge">${recipe.category}</span>
                <span class="badge ${badgeClass(recipe.category)}">${recipe.category}</span>
                <h3 class="card-title">${recipe.title}</h3>
                <p class="card-channel">📺 ${recipe.channel}</p>
                <div class="card-actions">
                    <a href="${recipe.videoUrl}" target="_blank" class="btn-video">▶️ Ver Video</a>
                    <button class="btn-save ${saved ? 'saved' : ''}" data-id="${recipe.id}">
                        ${saved ? '⭐ Guardado' : '☆ Guardar'}
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    // Save button listeners
    document.querySelectorAll('.btn-save').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            if (isVideoSaved(id)) {
                removeId(id);
                e.target.classList.remove('saved');
                e.target.textContent = '☆ Guardar';
                showToast('Video eliminado de guardados ❌');
                // Re-render if we're in "guardados" view
                const activeCat = document.querySelector('.categories li.active').getAttribute('data-category');
                if (activeCat === 'guardados') {
                    renderRecipes('guardados', searchInput.value);
                }
            } else {
                saveId(id);
                e.target.classList.add('saved');
                e.target.textContent = '⭐ Guardado';
                showToast('Video guardado ⭐');
            }
        });
    });
}

// ============================================================
// Category filter
// ============================================================
categoryItems.forEach(item => {
    item.addEventListener('click', () => {
        categoryItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const category = item.getAttribute('data-category');
        renderRecipes(category, searchInput.value);
    });
});

// ============================================================
// Search filter
// ============================================================
searchInput.addEventListener('input', (e) => {
    const activeCategory = document.querySelector('.categories li.active').getAttribute('data-category');
    renderRecipes(activeCategory, e.target.value);
});

// ============================================================
// Initial Render
// ============================================================
renderRecipes();
