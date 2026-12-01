---
title: Germany
title-de: Deutschland
nav-section: gallery
front-title-de: Deutschland
strip-title-de: Deutschland
layout:                 page
nav-name:               germany
gallery-directory:      /Gallery/Germany/
front-image:            /assets/images/Germany_front.jpg
front-title:            Germany
strip-image:            /assets/images/Germany_strip.jpg
strip-title:            Germany
---
{% include pswp-gallery.html name = page.nav-name directory = page.gallery-directory %}


{% include vertical-delimiter.html%}
## <a href="https://de.wikipedia.org/wiki/Hamburg" data-de="Hamburg">Hamburg</a>
{% include pswp-gallery.html name = "Hamburg" directory = "/Gallery/Germany/Hamburg/" %}

{% include vertical-delimiter.html%}
## <a href="https://de.wikipedia.org/wiki/Helgoland" data-de="Helgoland">Helgoland</a>
{% include pswp-gallery.html name = "Helgoland" directory = "/Gallery/Germany/Helgoland/" %}

{% include vertical-delimiter.html %}
## <a href="https://en.wikipedia.org/wiki/Southern_Germany" data-language="en">Southern Germany</a><a href="https://de.wikipedia.org/wiki/S%C3%BCddeutschland" data-language="de" hidden>Süddeutschland</a>
{: #southern-germany }
{% include pswp-gallery.html name = "SouthernGermany" directory = "/Gallery/Germany/SouthernGermany/" %}
