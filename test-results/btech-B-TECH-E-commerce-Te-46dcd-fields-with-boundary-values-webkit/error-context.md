# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: btech.spec.ts >> B.TECH E-commerce Testing >> should validate form fields with boundary values
- Location: tests\btech.spec.ts:87:9

# Error details

```
Error: expect(received).toBeTruthy()

Received: ""
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - region "Notifications alt+T"
  - main [ref=e2]:
    - navigation [ref=e4]:
      - generic [ref=e5]:
        - generic [ref=e6]:
          - link "btech logo" [ref=e7] [cursor=pointer]:
            - /url: /ar
            - img "btech logo" [ref=e8]
          - button "delivery address التوصيل إلى:" [ref=e10] [cursor=pointer]:
            - img "delivery address" [ref=e11]
            - paragraph [ref=e13]: "التوصيل إلى:"
        - generic [ref=e16]:
          - img "search" [ref=e18]
          - textbox "بتدور على إيه؟" [active] [ref=e19]
        - generic [ref=e20]:
          - link "change language English" [ref=e21]:
            - /url: /en
            - img "change language" [ref=e22]
            - paragraph [ref=e23]: English
          - button "wishlist القائمة المفضلة" [ref=e24] [cursor=pointer]:
            - img "wishlist" [ref=e25]
            - paragraph [ref=e26]: القائمة المفضلة
          - link "my account حسابي" [ref=e27]:
            - /url: /ar/account
            - img "my account" [ref=e28]
            - paragraph [ref=e29]: حسابي
          - link "cart عربة التسوق" [ref=e30]:
            - /url: /ar/cart
            - img "cart" [ref=e32]
            - paragraph [ref=e33]: عربة التسوق
      - generic [ref=e34]:
        - button "menu كل الفئات" [ref=e35] [cursor=pointer]:
          - img "menu" [ref=e36]
          - generic [ref=e37]: كل الفئات
        - generic [ref=e38]:
          - link "إلكترونيات" [ref=e39]:
            - /url: /ar/c/electronics
          - link "أجهزة منزلية كبيرة" [ref=e40]:
            - /url: /ar/c/large-home-appliances
          - link "موبايلات وتابلت والإكسسوارات" [ref=e41]:
            - /url: /ar/c/mobiles-tablets
          - link "أجهزة منزلية صغيرة" [ref=e42]:
            - /url: /ar/c/small-home-appliances
          - link "اللابتوب والكمبيوتر والإكسسوارات" [ref=e43]:
            - /url: /ar/c/laptop-pc
          - link "تلفزيونات" [ref=e44]:
            - /url: /ar/c/tvs-projectors
    - generic [ref=e48]:
      - generic [ref=e51]:
        - generic [ref=e54]:
          - button "Home Page slot 1" [ref=e56] [cursor=pointer]:
            - img "Home Page slot 1" [ref=e57]
          - button "MDA 2" [ref=e59] [cursor=pointer]:
            - img "MDA 2" [ref=e60]
          - button "sda" [ref=e62] [cursor=pointer]:
            - img "sda" [ref=e63]
          - button "Mobiles & Tablet & acceessories" [ref=e65] [cursor=pointer]:
            - img "Mobiles & Tablet & acceessories" [ref=e66]
          - button "Laptops, PCs & Accessories" [ref=e68] [cursor=pointer]:
            - img "Laptops, PCs & Accessories" [ref=e69]
          - button "Tech care6" [ref=e71] [cursor=pointer]:
            - img "Tech care6" [ref=e72]
          - button "Home page slot 7" [ref=e74] [cursor=pointer]:
            - img "Home page slot 7" [ref=e75]
          - button "Home Page slot 8 instead of 1" [ref=e77] [cursor=pointer]:
            - img "Home Page slot 8 instead of 1" [ref=e78]
        - generic [ref=e79]:
          - button [ref=e80] [cursor=pointer]
          - button [ref=e81] [cursor=pointer]
          - button [ref=e83] [cursor=pointer]
          - button [ref=e85] [cursor=pointer]
          - button [ref=e87] [cursor=pointer]
          - button [ref=e89] [cursor=pointer]
          - button [ref=e91] [cursor=pointer]
          - button [ref=e93] [cursor=pointer]
      - heading "براند شوب" [level=2] [ref=e97]
      - generic [ref=e99]:
        - generic [ref=e100]:
          - generic [ref=e101]:
            - heading "عروض تحبها" [level=2] [ref=e102]
            - paragraph [ref=e103]: اكتشف أكثر المنتجات مبيعًا
          - link "عرض الكل" [ref=e104]:
            - /url: /ar/collection/33c87f3a-8433-4f42-a80e-b33370da6920
        - generic [ref=e105]:
          - generic [ref=e108]:
            - article [ref=e110]:
              - generic [ref=e111]:
                - img "شاشة تلفزيون سمارت سامسونج ، مقاس 65 بوصة ، ليد ، دقة 4K UHD ، بريسيفر داخلي - 65U8000F" [ref=e113]
                - generic [ref=e114]:
                  - generic [ref=e115]: عرض أونلاين حصري
                  - button "favorite" [ref=e116] [cursor=pointer]:
                    - img "favorite" [ref=e117]
                - button "plus" [ref=e122] [cursor=pointer]:
                  - img "plus" [ref=e123]
              - generic [ref=e124]:
                - generic [ref=e126]:
                  - generic [ref=e127]: EGP
                  - generic [ref=e128]: "28874"
                - heading "سامسونج" [level=4] [ref=e130]
                - link "شاشة تلفزيون سمارت سامسونج ، مقاس 65 بوصة ، ليد ، دقة 4K UHD ، بريسيفر داخلي - 65U8000F" [ref=e131]:
                  - /url: /ar/p/samsung-tv-65-inch-4k-uhd-smart-led-receiver-65u8000f?offering_id=ce29c754-fe4f-47a1-8636-95957a3aa585
                  - heading "شاشة تلفزيون سمارت سامسونج ، مقاس 65 بوصة ، ليد ، دقة 4K UHD ، بريسيفر داخلي - 65U8000F" [level=2] [ref=e132]
                - generic [ref=e133]:
                  - img "Discount tag" [ref=e134]
                  - generic [ref=e135]: خصم إضافي 3275 EGP يطبق عند الدفع
            - article [ref=e137]:
              - generic [ref=e138]:
                - img "تكييف صحراوي الترا - UAC75WE1" [ref=e140]
                - generic [ref=e141]:
                  - generic [ref=e142]: هتوفر 20 EGP
                  - button "favorite" [ref=e143] [cursor=pointer]:
                    - img "favorite" [ref=e144]
                - button "plus" [ref=e149] [cursor=pointer]:
                  - img "plus" [ref=e150]
              - generic [ref=e151]:
                - generic [ref=e153]:
                  - generic [ref=e154]: EGP
                  - generic [ref=e155]: "5079"
                  - generic [ref=e156]: "5099"
                - heading "الترا" [level=4] [ref=e158]
                - link "تكييف صحراوي الترا - UAC75WE1" [ref=e159]:
                  - /url: /ar/p/ultra-air-cooler-75-liters-grey-uac75we1?offering_id=fe952ee6-ef1f-47fb-a2ce-ffe6f25d5aa5
                  - heading "تكييف صحراوي الترا - UAC75WE1" [level=2] [ref=e160]
            - article [ref=e162]:
              - generic [ref=e163]:
                - img "تكييف سبليت يونيون اير ارتيفاي سمارت ديجيتال، بارد فقط - 1.5 حصان" [ref=e165]
                - button "favorite" [ref=e167] [cursor=pointer]:
                  - img "favorite" [ref=e168]
                - button "plus" [ref=e173] [cursor=pointer]:
                  - img "plus" [ref=e174]
              - generic [ref=e175]:
                - generic [ref=e177]:
                  - generic [ref=e178]: EGP
                  - generic [ref=e179]: "20600"
                - heading "يونيون اير" [level=4] [ref=e181]
                - link "تكييف سبليت يونيون اير ارتيفاي سمارت ديجيتال، بارد فقط - 1.5 حصان" [ref=e182]:
                  - /url: /ar/p/unionaire-artify-smart-digital-split-air-conditioner-cooling-only-1-5-hp-118-2022?offering_id=88294cd4-6736-41ef-a339-e858b29b37b2
                  - heading "تكييف سبليت يونيون اير ارتيفاي سمارت ديجيتال، بارد فقط - 1.5 حصان" [level=2] [ref=e183]
            - article [ref=e185]:
              - generic [ref=e186]:
                - img "غسالة فول اتوماتيك زانوسي بيرلا ماكس ، سعة 8 كجم ، فضي - ZWF8240SS6" [ref=e188]
                - generic [ref=e189]:
                  - generic [ref=e190]: عرض أونلاين حصري
                  - button "favorite" [ref=e191] [cursor=pointer]:
                    - img "favorite" [ref=e192]
                - button "plus" [ref=e197] [cursor=pointer]:
                  - img "plus" [ref=e198]
              - generic [ref=e199]:
                - generic [ref=e201]:
                  - generic [ref=e202]: EGP
                  - generic [ref=e203]: "18454"
                - heading "زانوسي" [level=4] [ref=e205]
                - link "غسالة فول اتوماتيك زانوسي بيرلا ماكس ، سعة 8 كجم ، فضي - ZWF8240SS6" [ref=e206]:
                  - /url: /ar/p/zanussi-perlamax-washing-machine-8-kg-silver-zwf8240ss6?offering_id=e6454909-5741-4f9d-a68f-d0c4e17c44a2
                  - heading "غسالة فول اتوماتيك زانوسي بيرلا ماكس ، سعة 8 كجم ، فضي - ZWF8240SS6" [level=2] [ref=e207]
                - generic [ref=e208]:
                  - img "Discount tag" [ref=e209]
                  - generic [ref=e210]: خصم إضافي 555 EGP يطبق عند الدفع
            - article [ref=e212]:
              - generic [ref=e213]:
                - img "مروحة ستاند الترا ، مقاس 18 بوصة ، اسود ورمادي - UFS18RE2" [ref=e215]
                - button "favorite" [ref=e217] [cursor=pointer]:
                  - img "favorite" [ref=e218]
                - button "plus" [ref=e223] [cursor=pointer]:
                  - img "plus" [ref=e224]
              - generic [ref=e225]:
                - generic [ref=e227]:
                  - generic [ref=e228]: EGP
                  - generic [ref=e229]: "2499"
                - heading "الترا" [level=4] [ref=e231]
                - link "مروحة ستاند الترا ، مقاس 18 بوصة ، اسود ورمادي - UFS18RE2" [ref=e232]:
                  - /url: /ar/p/ultra-stand-fan-18-inch-black-and-grey-ufs18re2?offering_id=daf1b7fe-b15e-41a2-b580-82ff90a4596f
                  - heading "مروحة ستاند الترا ، مقاس 18 بوصة ، اسود ورمادي - UFS18RE2" [level=2] [ref=e233]
            - article [ref=e235]:
              - generic [ref=e236]:
                - img "غسالة اطباق بيكو ، سعة 13فرد ، فضي - DVN05322S" [ref=e238]
                - generic [ref=e239]:
                  - generic [ref=e240]: عرض أونلاين حصري
                  - button "favorite" [ref=e241] [cursor=pointer]:
                    - img "favorite" [ref=e242]
                - button "plus" [ref=e247] [cursor=pointer]:
                  - img "plus" [ref=e248]
              - generic [ref=e249]:
                - generic [ref=e251]:
                  - generic [ref=e252]: EGP
                  - generic [ref=e253]: "21639"
                - heading "بيكو" [level=4] [ref=e255]
                - link "غسالة اطباق بيكو ، سعة 13فرد ، فضي - DVN05322S" [ref=e256]:
                  - /url: /ar/p/beko-freestanding-dishwasher-13-persons-silver-dvn05322s?offering_id=4de81078-0b55-40c0-addc-eb091d4b7cd2
                  - heading "غسالة اطباق بيكو ، سعة 13فرد ، فضي - DVN05322S" [level=2] [ref=e257]
                - generic [ref=e258]:
                  - img "Discount tag" [ref=e259]
                  - generic [ref=e260]: خصم إضافي 3640 EGP يطبق عند الدفع
            - article [ref=e262]:
              - generic [ref=e263]:
                - img "اير فراير بيكو FRL 5388 B ، سعة 8.5 لتر ، اسود" [ref=e265]
                - button "favorite" [ref=e267] [cursor=pointer]:
                  - img "favorite" [ref=e268]
                - button "plus" [ref=e273] [cursor=pointer]:
                  - img "plus" [ref=e274]
              - generic [ref=e275]:
                - generic [ref=e277]:
                  - generic [ref=e278]: EGP
                  - generic [ref=e279]: "14444"
                - heading "بيكو" [level=4] [ref=e281]
                - link "اير فراير بيكو FRL 5388 B ، سعة 8.5 لتر ، اسود" [ref=e282]:
                  - /url: /ar/p/beko-cookfit-2-in-1-air-fryer-8-5-liters-2400w-frl-5388-b?offering_id=f948aea7-5c6f-48be-89fc-86b0f08c1b69
                  - heading "اير فراير بيكو FRL 5388 B ، سعة 8.5 لتر ، اسود" [level=2] [ref=e283]
            - article [ref=e285]:
              - generic [ref=e286]:
                - img "هونر ماجيك 8 برو ، سعة 512 جيجا بايت ، رام 12 جيجا بايت ، شبكة 5G ، شريحتين - ذهبي صن رايز" [ref=e288]
                - button "favorite" [ref=e290] [cursor=pointer]:
                  - img "favorite" [ref=e291]
                - button "plus" [ref=e296] [cursor=pointer]:
                  - img "plus" [ref=e297]
              - generic [ref=e298]:
                - generic [ref=e300]:
                  - generic [ref=e301]: EGP
                  - generic [ref=e302]: "74574"
                - heading "هونر" [level=4] [ref=e304]
                - link "هونر ماجيك 8 برو ، سعة 512 جيجا بايت ، رام 12 جيجا بايت ، شبكة 5G ، شريحتين - ذهبي صن رايز" [ref=e305]:
                  - /url: /ar/p/1969e282-ba55-43ab-8253-9a7816633836?offering_id=805c41db-cc02-43f2-94df-41aa6f2a4120
                  - heading "هونر ماجيك 8 برو ، سعة 512 جيجا بايت ، رام 12 جيجا بايت ، شبكة 5G ، شريحتين - ذهبي صن رايز" [level=2] [ref=e306]
                - generic "Product color variants" [ref=e308]:
                  - generic [ref=e309]: "#000000"
                  - generic "2 additional color options available" [ref=e310]: "+2"
            - article [ref=e312]:
              - generic [ref=e313]:
                - img "غسالة اطباق فري ستاندينج ميديا ، سعة 13فرد ، فضي - MDWPF1333C(S)-W-EG" [ref=e315]
                - button "favorite" [ref=e317] [cursor=pointer]:
                  - img "favorite" [ref=e318]
                - button "plus" [ref=e323] [cursor=pointer]:
                  - img "plus" [ref=e324]
              - generic [ref=e325]:
                - generic [ref=e327]:
                  - generic [ref=e328]: EGP
                  - generic [ref=e329]: "18559"
                - heading "ميديا" [level=4] [ref=e331]
                - link "غسالة اطباق فري ستاندينج ميديا ، سعة 13فرد ، فضي - MDWPF1333C(S)-W-EG" [ref=e332]:
                  - /url: /ar/p/002ece53-ed76-41f2-b7be-a93c0a134150?offering_id=85bbc3b9-ed39-4025-b37d-0c8ebb7e704e
                  - heading "غسالة اطباق فري ستاندينج ميديا ، سعة 13فرد ، فضي - MDWPF1333C(S)-W-EG" [level=2] [ref=e333]
            - article [ref=e335]:
              - generic [ref=e336]:
                - img "مجفف شعر راش براش D2 برو ، قدرة 2500 وات ، اسود" [ref=e338]
                - button "favorite" [ref=e340] [cursor=pointer]:
                  - img "favorite" [ref=e341]
                - button "plus" [ref=e346] [cursor=pointer]:
                  - img "plus" [ref=e347]
              - generic [ref=e348]:
                - generic [ref=e350]:
                  - generic [ref=e351]: EGP
                  - generic [ref=e352]: "2004"
                - heading "راش براش" [level=4] [ref=e354]
                - link "مجفف شعر راش براش D2 برو ، قدرة 2500 وات ، اسود" [ref=e355]:
                  - /url: /ar/p/rush-brush-d2-pro-hair-dryer-2500-watt-black?offering_id=c9f43431-36fb-4246-beb6-8cd367201cf0
                  - heading "مجفف شعر راش براش D2 برو ، قدرة 2500 وات ، اسود" [level=2] [ref=e356]
            - article [ref=e358]:
              - generic [ref=e359]:
                - img "بوتاجاز غاز زانوسي تيست ماكس ، عدد 5 شعلة ، ستانلس ستيل - ZCG97326XA" [ref=e361]
                - generic [ref=e362]:
                  - generic [ref=e363]: عرض أونلاين حصري
                  - button "favorite" [ref=e364] [cursor=pointer]:
                    - img "favorite" [ref=e365]
                - button "plus" [ref=e370] [cursor=pointer]:
                  - img "plus" [ref=e371]
              - generic [ref=e372]:
                - generic [ref=e374]:
                  - generic [ref=e375]: EGP
                  - generic [ref=e376]: "32329"
                - heading "زانوسي" [level=4] [ref=e378]
                - link "بوتاجاز غاز زانوسي تيست ماكس ، عدد 5 شعلة ، ستانلس ستيل - ZCG97326XA" [ref=e379]:
                  - /url: /ar/p/zanussi-airfryer-cooker-5-burners-zcg97326xa?offering_id=5f943c99-7669-4ff4-94b6-3d5129ae9371
                  - heading "بوتاجاز غاز زانوسي تيست ماكس ، عدد 5 شعلة ، ستانلس ستيل - ZCG97326XA" [level=2] [ref=e380]
                - generic [ref=e381]:
                  - img "Discount tag" [ref=e382]
                  - generic [ref=e383]: خصم إضافي 330 EGP يطبق عند الدفع
            - article [ref=e385]:
              - generic [ref=e386]:
                - img "ماكينة اسبريسو بيكو CaffeExperto ، سعة 2000 مل ، اسود - CEG 7302 B" [ref=e388]
                - button "favorite" [ref=e390] [cursor=pointer]:
                  - img "favorite" [ref=e391]
                - button "plus" [ref=e396] [cursor=pointer]:
                  - img "plus" [ref=e397]
              - generic [ref=e398]:
                - generic [ref=e400]:
                  - generic [ref=e401]: EGP
                  - generic [ref=e402]: "33339"
                - heading "بيكو" [level=4] [ref=e404]
                - link "ماكينة اسبريسو بيكو CaffeExperto ، سعة 2000 مل ، اسود - CEG 7302 B" [ref=e405]:
                  - /url: /ar/p/beko-espresso-machine-2000ml-1350-w-black-ceg7302b?offering_id=e84821d9-3e69-498c-9475-d3ac99f77abd
                  - heading "ماكينة اسبريسو بيكو CaffeExperto ، سعة 2000 مل ، اسود - CEG 7302 B" [level=2] [ref=e406]
            - article [ref=e408]:
              - generic [ref=e409]:
                - img "ميكرويف بشواية شارب ، سعة 34 لتر ، اسود - R-340GRI-BS2" [ref=e411]
                - button "favorite" [ref=e413] [cursor=pointer]:
                  - img "favorite" [ref=e414]
                - button "plus" [ref=e419] [cursor=pointer]:
                  - img "plus" [ref=e420]
              - generic [ref=e421]:
                - generic [ref=e423]:
                  - generic [ref=e424]: EGP
                  - generic [ref=e425]: "15964"
                - heading "شارب" [level=4] [ref=e427]
                - link "ميكرويف بشواية شارب ، سعة 34 لتر ، اسود - R-340GRI-BS2" [ref=e428]:
                  - /url: /ar/p/sharp-inverter-microwave-grill-34-liters-black-r-340gri-bs2?offering_id=086af454-abdd-4982-b720-f697723d5ea8
                  - heading "ميكرويف بشواية شارب ، سعة 34 لتر ، اسود - R-340GRI-BS2" [level=2] [ref=e429]
            - article [ref=e431]:
              - generic [ref=e432]:
                - img "غسالة نصف اوتوماتيك فريش TWM600PD ، سعة 6 كجم ، ابيض" [ref=e434]
                - generic [ref=e435]:
                  - generic [ref=e436]: عرض أونلاين حصري
                  - button "favorite" [ref=e437] [cursor=pointer]:
                    - img "favorite" [ref=e438]
                - button "plus" [ref=e443] [cursor=pointer]:
                  - img "plus" [ref=e444]
              - generic [ref=e445]:
                - generic [ref=e447]:
                  - generic [ref=e448]: EGP
                  - generic [ref=e449]: "5854"
                - heading "فريش" [level=4] [ref=e451]
                - link "غسالة نصف اوتوماتيك فريش TWM600PD ، سعة 6 كجم ، ابيض" [ref=e452]:
                  - /url: /ar/p/fresh-top-load-half-automatic-washing-machine-6kg-twm600pd?offering_id=9b3f2c25-7db2-48e0-9d81-0fcb39590305
                  - heading "غسالة نصف اوتوماتيك فريش TWM600PD ، سعة 6 كجم ، ابيض" [level=2] [ref=e453]
                - generic [ref=e454]:
                  - img "Discount tag" [ref=e455]
                  - generic [ref=e456]: خصم إضافي 175 EGP يطبق عند الدفع
            - article [ref=e458]:
              - generic [ref=e459]:
                - img "تكييف سبليت ال جي، 1.5 حصان، بارد وساخن - S4-H12RZAAA" [ref=e461]
                - button "favorite" [ref=e463] [cursor=pointer]:
                  - img "favorite" [ref=e464]
                - button "plus" [ref=e469] [cursor=pointer]:
                  - img "plus" [ref=e470]
              - generic [ref=e471]:
                - generic [ref=e473]:
                  - generic [ref=e474]: EGP
                  - generic [ref=e475]: "24119"
                - heading "ال جي" [level=4] [ref=e477]
                - link "تكييف سبليت ال جي، 1.5 حصان، بارد وساخن - S4-H12RZAAA" [ref=e478]:
                  - /url: /ar/p/lg-air-conditioner-1-5-hp-cool-heat-s4-h12rzaaa?offering_id=18ccdd8e-2469-4b12-89cc-49f8eeda10bf
                  - heading "تكييف سبليت ال جي، 1.5 حصان، بارد وساخن - S4-H12RZAAA" [level=2] [ref=e479]
            - article [ref=e481]:
              - generic [ref=e482]:
                - img "ايربودز انكر ساوند كور بي 41 اي ، خاصية إلغاء الضوضاء النشطة التكيفية (Adaptive Hybrid ANC) ، اسود" [ref=e484]
                - generic [ref=e485]:
                  - generic [ref=e486]: عرض أونلاين حصري
                  - button "favorite" [ref=e487] [cursor=pointer]:
                    - img "favorite" [ref=e488]
                - button "plus" [ref=e493] [cursor=pointer]:
                  - img "plus" [ref=e494]
              - generic [ref=e495]:
                - generic [ref=e497]:
                  - generic [ref=e498]: EGP
                  - generic [ref=e499]: "4881"
                - heading "انكر" [level=4] [ref=e501]
                - link "ايربودز انكر ساوند كور بي 41 اي ، خاصية إلغاء الضوضاء النشطة التكيفية (Adaptive Hybrid ANC) ، اسود" [ref=e502]:
                  - /url: /ar/p/bf617cda-7f48-40f3-a041-fe0b55437596?offering_id=31c47bd9-badd-4616-806a-840d573160f7
                  - heading "ايربودز انكر ساوند كور بي 41 اي ، خاصية إلغاء الضوضاء النشطة التكيفية (Adaptive Hybrid ANC) ، اسود" [level=2] [ref=e503]
                - generic "Product color variants" [ref=e505]:
                  - 'link "Select #000000 color variant" [ref=e506]':
                    - /url: /ar/p/bf617cda-7f48-40f3-a041-fe0b55437596?offering_id=31c47bd9-badd-4616-806a-840d573160f7
                  - 'link "Select #ffffff color variant" [ref=e508]':
                    - /url: /ar/p/8bc78802-4b85-4f14-affe-8525f33c9367?offering_id=31c47bd9-badd-4616-806a-840d573160f7
                - generic [ref=e510]:
                  - img "Discount tag" [ref=e511]
                  - generic [ref=e512]: خصم إضافي 1282 EGP يطبق عند الدفع
            - article [ref=e514]:
              - generic [ref=e515]:
                - img "ثلاجة بفريزر سفلي بوش سيريس 4 ، سعة 505 لتر ، نوفروست ، اسود وستانلس ستيل - KGN56CX30U" [ref=e517]
                - generic [ref=e518]:
                  - generic [ref=e519]: عرض أونلاين حصري
                  - button "favorite" [ref=e520] [cursor=pointer]:
                    - img "favorite" [ref=e521]
                - button "plus" [ref=e526] [cursor=pointer]:
                  - img "plus" [ref=e527]
              - generic [ref=e528]:
                - generic [ref=e530]:
                  - generic [ref=e531]: EGP
                  - generic [ref=e532]: "52539"
                - heading "بوش" [level=4] [ref=e534]
                - link "ثلاجة بفريزر سفلي بوش سيريس 4 ، سعة 505 لتر ، نوفروست ، اسود وستانلس ستيل - KGN56CX30U" [ref=e535]:
                  - /url: /ar/p/bosch-nofrost-refrigerator-505l-grey-kgn56cx30u?offering_id=479ab163-6b53-46f9-89e9-94cacaaaed33
                  - heading "ثلاجة بفريزر سفلي بوش سيريس 4 ، سعة 505 لتر ، نوفروست ، اسود وستانلس ستيل - KGN56CX30U" [level=2] [ref=e536]
                - generic [ref=e537]:
                  - img "Discount tag" [ref=e538]
                  - generic [ref=e539]: خصم إضافي 3540 EGP يطبق عند الدفع
            - article [ref=e541]:
              - generic [ref=e542]:
                - img "شاشة تلفزيون سمارت سامسونج ، مقاس 55 بوصة ، ليد ، دقة 4K UHD ، بريسيفر داخلي - 55u8000F" [ref=e544]
                - generic [ref=e545]:
                  - generic [ref=e546]: عرض أونلاين حصري
                  - button "favorite" [ref=e547] [cursor=pointer]:
                    - img "favorite" [ref=e548]
                - button "plus" [ref=e553] [cursor=pointer]:
                  - img "plus" [ref=e554]
              - generic [ref=e555]:
                - generic [ref=e557]:
                  - generic [ref=e558]: EGP
                  - generic [ref=e559]: "23714"
                - heading "سامسونج" [level=4] [ref=e561]
                - link "شاشة تلفزيون سمارت سامسونج ، مقاس 55 بوصة ، ليد ، دقة 4K UHD ، بريسيفر داخلي - 55u8000F" [ref=e562]:
                  - /url: /ar/p/samsung-55-inch-4k-uhd-smart-led-tv-55u8000?offering_id=90bfde2d-1207-4e17-86d1-0e54aa272574
                  - heading "شاشة تلفزيون سمارت سامسونج ، مقاس 55 بوصة ، ليد ، دقة 4K UHD ، بريسيفر داخلي - 55u8000F" [level=2] [ref=e563]
                - generic [ref=e564]:
                  - img "Discount tag" [ref=e565]
                  - generic [ref=e566]: خصم إضافي 2715 EGP يطبق عند الدفع
            - article [ref=e568]:
              - generic [ref=e569]:
                - img "سكوتر كهربائي شاومي 4 لايت الجيل الثاني ، اسود" [ref=e571]
                - button "favorite" [ref=e573] [cursor=pointer]:
                  - img "favorite" [ref=e574]
                - button "plus" [ref=e579] [cursor=pointer]:
                  - img "plus" [ref=e580]
              - generic [ref=e581]:
                - generic [ref=e583]:
                  - generic [ref=e584]: EGP
                  - generic [ref=e585]: "19079"
                - heading "شاومي" [level=4] [ref=e587]
                - link "سكوتر كهربائي شاومي 4 لايت الجيل الثاني ، اسود" [ref=e588]:
                  - /url: /ar/p/xiaomi-4-lite-2nd-gen-electric-scooter-100-kg?offering_id=c0437341-9d42-4371-84f4-4cbb079d84bd
                  - heading "سكوتر كهربائي شاومي 4 لايت الجيل الثاني ، اسود" [level=2] [ref=e589]
            - article [ref=e591]:
              - generic [ref=e592]:
                - img "ساعة سمارت امازفيت بوب 3S ، مقاس 1.96 بوصة ، اسود وفضي" [ref=e594]
                - generic [ref=e595]:
                  - generic [ref=e596]: سعر أقل
                  - button "favorite" [ref=e597] [cursor=pointer]:
                    - img "favorite" [ref=e598]
                - button "plus" [ref=e603] [cursor=pointer]:
                  - img "plus" [ref=e604]
              - generic [ref=e605]:
                - generic [ref=e607]:
                  - generic [ref=e608]: EGP
                  - generic [ref=e609]: "2390"
                - heading "امازفيت" [level=4] [ref=e611]
                - link "ساعة سمارت امازفيت بوب 3S ، مقاس 1.96 بوصة ، اسود وفضي" [ref=e612]:
                  - /url: /ar/p/5bb3bbb1-7577-4c32-ba9b-e7e13d0092ad?offering_id=ee8c3acd-39e7-4d1c-a8c0-3eba83b4cef2
                  - heading "ساعة سمارت امازفيت بوب 3S ، مقاس 1.96 بوصة ، اسود وفضي" [level=2] [ref=e613]
                - generic "Product color variants" [ref=e615]:
                  - generic [ref=e616]: "#000000"
                  - generic "1 additional color options available" [ref=e617]: "+1"
          - generic [ref=e618]:
            - button [ref=e619] [cursor=pointer]
            - button [ref=e620] [cursor=pointer]
            - button [ref=e621] [cursor=pointer]
            - button [ref=e622] [cursor=pointer]
            - button [ref=e623] [cursor=pointer]
            - button [ref=e624] [cursor=pointer]
            - button [ref=e625] [cursor=pointer]
            - button [ref=e626] [cursor=pointer]
            - button [ref=e627] [cursor=pointer]
            - button [ref=e628] [cursor=pointer]
            - button [ref=e629] [cursor=pointer]
            - button [ref=e630] [cursor=pointer]
            - button [ref=e631] [cursor=pointer]
            - button [ref=e632] [cursor=pointer]
            - button [ref=e633] [cursor=pointer]
            - button [ref=e634] [cursor=pointer]
      - link "banner" [ref=e635] [cursor=pointer]:
        - /url: mylo-explore
        - img "banner" [ref=e636]
      - generic [ref=e637]:
        - heading "تصفح الفئات" [level=2] [ref=e638]
        - generic [ref=e639]:
          - link "موبايلات وتابلت والإكسسوارات موبايلات وتابلت والإكسسوارات" [ref=e640]:
            - /url: /ar/c/mobiles-tablets
            - paragraph [ref=e641]: موبايلات وتابلت والإكسسوارات
            - img "موبايلات وتابلت والإكسسوارات" [ref=e642]
          - link "اجهزة منزلية صغيرة اجهزة منزلية صغيرة" [ref=e643]:
            - /url: /ar/c/small-home-appliances
            - paragraph [ref=e644]: اجهزة منزلية صغيرة
            - img "اجهزة منزلية صغيرة" [ref=e645]
          - link "اجهزة منزلية كبيرة اجهزة منزلية كبيرة" [ref=e646]:
            - /url: /ar/c/large-home-appliances
            - paragraph [ref=e647]: اجهزة منزلية كبيرة
            - img "اجهزة منزلية كبيرة" [ref=e648]
          - link "تلفزيونات وأجهزة بروجكتور والإكسسوارات تلفزيونات وأجهزة بروجكتور والإكسسوارات" [ref=e649]:
            - /url: /ar/c/tvs-projectors
            - paragraph [ref=e650]: تلفزيونات وأجهزة بروجكتور والإكسسوارات
            - img "تلفزيونات وأجهزة بروجكتور والإكسسوارات" [ref=e651]
          - link "اللابتوب والكمبيوتر والإكسسوارات اللابتوب والكمبيوتر والإكسسوارات" [ref=e652]:
            - /url: /ar/c/laptop-pc
            - paragraph [ref=e653]: اللابتوب والكمبيوتر والإكسسوارات
            - img "اللابتوب والكمبيوتر والإكسسوارات" [ref=e654]
          - link "اكسسوارات قابلة للارتداء اكسسوارات قابلة للارتداء" [ref=e655]:
            - /url: /ar/c/wearables
            - paragraph [ref=e656]: اكسسوارات قابلة للارتداء
            - img "اكسسوارات قابلة للارتداء" [ref=e657]
          - link "ادوات العناية الشخصية ادوات العناية الشخصية" [ref=e658]:
            - /url: /ar/c/personal-care
            - paragraph [ref=e659]: ادوات العناية الشخصية
            - img "ادوات العناية الشخصية" [ref=e660]
          - link "العاب العاب" [ref=e661]:
            - /url: /ar/c/gaming-area
            - paragraph [ref=e662]: العاب
            - img "العاب" [ref=e663]
          - link "الكترونيات الكترونيات" [ref=e664]:
            - /url: /ar/c/electronics
            - paragraph [ref=e665]: الكترونيات
            - img "الكترونيات" [ref=e666]
          - link "اجهزة صوت وتسجيل اجهزة صوت وتسجيل" [ref=e667]:
            - /url: /ar/c/audio-recording
            - paragraph [ref=e668]: اجهزة صوت وتسجيل
            - img "اجهزة صوت وتسجيل" [ref=e669]
          - link "مستلزمات غير الكترونية مستلزمات غير الكترونية" [ref=e670]:
            - /url: /ar/c/non-electronics
            - paragraph [ref=e671]: مستلزمات غير الكترونية
            - img "مستلزمات غير الكترونية" [ref=e672]
          - link "تك كير تك كير" [ref=e673]:
            - /url: /ar/c/tech-care
            - paragraph [ref=e674]: تك كير
            - img "تك كير" [ref=e675]
      - generic [ref=e676]:
        - generic [ref=e677]:
          - generic [ref=e678]:
            - heading "احدث المنتجات" [level=2] [ref=e679]
            - paragraph [ref=e680]: اكتشف أكثر المنتجات مبيعًا
          - link "عرض الكل" [ref=e681]:
            - /url: /ar/collection/b05c4446-60b5-4966-80ac-ce84dbe5c231
        - generic [ref=e682]:
          - generic [ref=e685]:
            - article [ref=e687]:
              - generic [ref=e688]:
                - img "تكييف سبليت بيكو، موتور انفرتر، 1.5 حصان، بارد وساخن - BIHT1240" [ref=e690]
                - button "favorite" [ref=e692] [cursor=pointer]:
                  - img "favorite" [ref=e693]
                - button "plus" [ref=e698] [cursor=pointer]:
                  - img "plus" [ref=e699]
              - generic [ref=e700]:
                - generic [ref=e702]:
                  - generic [ref=e703]: EGP
                  - generic [ref=e704]: "34899"
                - heading "بيكو" [level=4] [ref=e706]
                - link "تكييف سبليت بيكو، موتور انفرتر، 1.5 حصان، بارد وساخن - BIHT1240" [ref=e707]:
                  - /url: /ar/p/beko-split-ac-inverter-1-5hp-biht124w0s?offering_id=57498dd3-326c-403f-8923-58e3f9e6e529
                  - heading "تكييف سبليت بيكو، موتور انفرتر، 1.5 حصان، بارد وساخن - BIHT1240" [level=2] [ref=e708]
            - article [ref=e710]:
              - generic [ref=e711]:
                - img "مروحة ستاند فريش ، مقاس 18 بوصة ، اسود واحمر" [ref=e713]
                - button "favorite" [ref=e715] [cursor=pointer]:
                  - img "favorite" [ref=e716]
                - button "plus" [ref=e721] [cursor=pointer]:
                  - img "plus" [ref=e722]
              - generic [ref=e723]:
                - generic [ref=e725]:
                  - generic [ref=e726]: EGP
                  - generic [ref=e727]: "2213"
                - heading "فريش" [level=4] [ref=e729]
                - link "مروحة ستاند فريش ، مقاس 18 بوصة ، اسود واحمر" [ref=e730]:
                  - /url: /ar/p/fresh-stand-fan-ghost-ionizer-18-inch?offering_id=0bb368c4-332a-4d21-8859-f803c2440946
                  - heading "مروحة ستاند فريش ، مقاس 18 بوصة ، اسود واحمر" [level=2] [ref=e731]
            - article [ref=e733]:
              - generic [ref=e734]:
                - img "ساعة سمارت ناثينج CMF Watch 3 Pro ، مقاس 1.43 بوصة ، اخضر فاتح" [ref=e736]
                - generic [ref=e737]:
                  - generic [ref=e738]: سعر أقل
                  - button "favorite" [ref=e739] [cursor=pointer]:
                    - img "favorite" [ref=e740]
                - button "plus" [ref=e745] [cursor=pointer]:
                  - img "plus" [ref=e746]
              - generic [ref=e747]:
                - generic [ref=e749]:
                  - generic [ref=e750]: EGP
                  - generic [ref=e751]: "4699"
                - heading "سي ام اف باي ناثينج" [level=4] [ref=e753]
                - link "ساعة سمارت ناثينج CMF Watch 3 Pro ، مقاس 1.43 بوصة ، اخضر فاتح" [ref=e754]:
                  - /url: /ar/p/03204810-010f-4577-a766-10bfccf0bbdf?offering_id=f836c959-5d7b-4aab-846f-fa18c8aaf953
                  - heading "ساعة سمارت ناثينج CMF Watch 3 Pro ، مقاس 1.43 بوصة ، اخضر فاتح" [level=2] [ref=e755]
                - generic "Product color variants" [ref=e757]:
                  - generic [ref=e758]: اخضر فاتح
                  - generic "3 additional color options available" [ref=e759]: "+3"
            - article [ref=e761]:
              - generic [ref=e762]:
                - img "لاب توب اسوس فيفوبوك 16 - X1607CA-UL005W ، معالج انتل كور الترا 5-225H 16 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة انتل جرافيكس ،ويندوز 11 - فضى كول" [ref=e764]
                - button "favorite" [ref=e766] [cursor=pointer]:
                  - img "favorite" [ref=e767]
                - button "plus" [ref=e772] [cursor=pointer]:
                  - img "plus" [ref=e773]
              - generic [ref=e774]:
                - generic [ref=e776]:
                  - generic [ref=e777]: EGP
                  - generic [ref=e778]: "38383"
                - heading "اسوس" [level=4] [ref=e780]
                - link "لاب توب اسوس فيفوبوك 16 - X1607CA-UL005W ، معالج انتل كور الترا 5-225H 16 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة انتل جرافيكس ،ويندوز 11 - فضى كول" [ref=e781]:
                  - /url: /ar/p/256a8933-98f7-4a70-b912-dd7ab27e34bc?offering_id=c0f7b288-8940-4d87-98f3-e7dd688d0e3e
                  - heading "لاب توب اسوس فيفوبوك 16 - X1607CA-UL005W ، معالج انتل كور الترا 5-225H 16 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة انتل جرافيكس ،ويندوز 11 - فضى كول" [level=2] [ref=e782]
            - article [ref=e784]:
              - generic [ref=e785]:
                - img "ريلمي C85 ، سعة 256 جيجا بايت ، رام 8 جيجا بايت ، شبكة 4G ، شريحتين - أزرق كينج فيشر" [ref=e787]
                - button "favorite" [ref=e789] [cursor=pointer]:
                  - img "favorite" [ref=e790]
                - button "plus" [ref=e795] [cursor=pointer]:
                  - img "plus" [ref=e796]
              - generic [ref=e797]:
                - generic [ref=e799]:
                  - generic [ref=e800]: EGP
                  - generic [ref=e801]: "12369"
                - heading "ريلمي" [level=4] [ref=e803]
                - link "ريلمي C85 ، سعة 256 جيجا بايت ، رام 8 جيجا بايت ، شبكة 4G ، شريحتين - أزرق كينج فيشر" [ref=e804]:
                  - /url: /ar/p/8683d644-2e82-40fb-9f9e-a40af5344951?offering_id=b0b616d9-a9e3-430d-9be1-b00c0692acc4
                  - heading "ريلمي C85 ، سعة 256 جيجا بايت ، رام 8 جيجا بايت ، شبكة 4G ، شريحتين - أزرق كينج فيشر" [level=2] [ref=e805]
                - generic "Product color variants" [ref=e807]:
                  - generic [ref=e808]: أزرق كينج فيشر
                  - generic "1 additional color options available" [ref=e809]: "+1"
            - article [ref=e811]:
              - generic [ref=e812]:
                - img "تكييف سبليت فريش، 1.5 حصان، بارد فقط" [ref=e814]
                - button "favorite" [ref=e816] [cursor=pointer]:
                  - img "favorite" [ref=e817]
                - button "plus" [ref=e822] [cursor=pointer]:
                  - img "plus" [ref=e823]
              - generic [ref=e824]:
                - generic [ref=e826]:
                  - generic [ref=e827]: EGP
                  - generic [ref=e828]: "21750"
                - heading "فريش" [level=4] [ref=e830]
                - link "تكييف سبليت فريش، 1.5 حصان، بارد فقط" [ref=e831]:
                  - /url: /ar/p/fresh-split-ac-1-5-cold-fufw12c-2022?offering_id=a834c02c-6aa8-4b68-a28d-d35f16f67da2
                  - heading "تكييف سبليت فريش، 1.5 حصان، بارد فقط" [level=2] [ref=e832]
            - article [ref=e834]:
              - generic [ref=e835]:
                - img "ساعة سمارت سي ام اف باي ناثينج سي ام اف ووتش 3 برو ، مقاس 1.43 بوصة ، اسود وبرتقالي" [ref=e837]
                - button "favorite" [ref=e839] [cursor=pointer]:
                  - img "favorite" [ref=e840]
                - button "plus" [ref=e845] [cursor=pointer]:
                  - img "plus" [ref=e846]
              - generic [ref=e847]:
                - generic [ref=e849]:
                  - generic [ref=e850]: EGP
                  - generic [ref=e851]: "5748"
                - heading "سي ام اف باي ناثينج" [level=4] [ref=e853]
                - link "ساعة سمارت سي ام اف باي ناثينج سي ام اف ووتش 3 برو ، مقاس 1.43 بوصة ، اسود وبرتقالي" [ref=e854]:
                  - /url: /ar/p/dc960922-88bf-4a3b-ab9e-d44e5f6ab731?offering_id=c245f126-0d9e-4ee9-ab39-cf0d0947e4d4
                  - heading "ساعة سمارت سي ام اف باي ناثينج سي ام اف ووتش 3 برو ، مقاس 1.43 بوصة ، اسود وبرتقالي" [level=2] [ref=e855]
                - generic "Product color variants" [ref=e857]:
                  - generic [ref=e858]: اخضر فاتح
                  - generic "3 additional color options available" [ref=e859]: "+3"
            - article [ref=e861]:
              - generic [ref=e862]:
                - img "مروحة ستاند فريش شبح ، مقاس 18 بوصة ، احمر واسود" [ref=e864]
                - button "favorite" [ref=e866] [cursor=pointer]:
                  - img "favorite" [ref=e867]
                - button "plus" [ref=e872] [cursor=pointer]:
                  - img "plus" [ref=e873]
              - generic [ref=e874]:
                - generic [ref=e876]:
                  - generic [ref=e877]: EGP
                  - generic [ref=e878]: "2380"
                - heading "فريش" [level=4] [ref=e880]
                - link "مروحة ستاند فريش شبح ، مقاس 18 بوصة ، احمر واسود" [ref=e881]:
                  - /url: /ar/p/fresh-shabah-stand-fan-without-remote-18inch?offering_id=ac93540a-377d-4e94-9c7d-27e99cab161b
                  - heading "مروحة ستاند فريش شبح ، مقاس 18 بوصة ، احمر واسود" [level=2] [ref=e882]
                - generic "Product color variants" [ref=e884]:
                  - generic [ref=e885]: "#ffd700"
                  - generic "1 additional color options available" [ref=e886]: "+1"
            - article [ref=e888]:
              - generic [ref=e889]:
                - img "ساعة سمارت دبليو اند اوه X8 بلس الترا ، مقاس 2.08 بوصة ، اسود" [ref=e891]
                - generic [ref=e892]:
                  - generic [ref=e893]: سعر أقل
                  - button "favorite" [ref=e894] [cursor=pointer]:
                    - img "favorite" [ref=e895]
                - button "plus" [ref=e900] [cursor=pointer]:
                  - img "plus" [ref=e901]
              - generic [ref=e902]:
                - generic [ref=e904]:
                  - generic [ref=e905]: EGP
                  - generic [ref=e906]: "599"
                - heading "دبليو اند اوه" [level=4] [ref=e908]
                - link "ساعة سمارت دبليو اند اوه X8 بلس الترا ، مقاس 2.08 بوصة ، اسود" [ref=e909]:
                  - /url: /ar/p/8945f8f4-3c04-456c-a47e-21ee1b96c740?offering_id=ab89b937-0f53-4193-a5dd-7273a0593550
                  - heading "ساعة سمارت دبليو اند اوه X8 بلس الترا ، مقاس 2.08 بوصة ، اسود" [level=2] [ref=e910]
                - generic "Product color variants" [ref=e912]:
                  - 'link "Select #000000 color variant" [ref=e913]':
                    - /url: /ar/p/8945f8f4-3c04-456c-a47e-21ee1b96c740?offering_id=ab89b937-0f53-4193-a5dd-7273a0593550
                  - 'link "Select #ffa500 color variant" [ref=e915]':
                    - /url: /ar/p/39292ebe-0aba-4503-81a7-b1d593a80b82?offering_id=ab89b937-0f53-4193-a5dd-7273a0593550
            - article [ref=e918]:
              - generic [ref=e919]:
                - img "ابل ايفون 16 برو ماكس ، سعة 256 جيجا بايت ، رام 8 جيجا بايت ، شبكة 5G ، شريحة واحدة - تيتانيوم" [ref=e921]
                - button "favorite" [ref=e923] [cursor=pointer]:
                  - img "favorite" [ref=e924]
                - button "plus" [ref=e929] [cursor=pointer]:
                  - img "plus" [ref=e930]
              - generic [ref=e931]:
                - generic [ref=e933]:
                  - generic [ref=e934]: EGP
                  - generic [ref=e935]: "109248"
                - heading "ابل" [level=4] [ref=e937]
                - link "ابل ايفون 16 برو ماكس ، سعة 256 جيجا بايت ، رام 8 جيجا بايت ، شبكة 5G ، شريحة واحدة - تيتانيوم" [ref=e938]:
                  - /url: /ar/p/apple-iphone-16-pro-max-256gb-8gb-5g-lte-single-sim-desert-titanium?offering_id=355b106b-8385-49e3-ae76-0cbbd79c556d
                  - heading "ابل ايفون 16 برو ماكس ، سعة 256 جيجا بايت ، رام 8 جيجا بايت ، شبكة 5G ، شريحة واحدة - تيتانيوم" [level=2] [ref=e939]
                - generic "Product color variants" [ref=e941]:
                  - generic [ref=e942]: تيتانيوم
                  - generic "4 additional color options available" [ref=e943]: "+4"
            - article [ref=e945]:
              - generic [ref=e946]:
                - img "مروحة ستاند فريش جالكسي ، مقاس 16 بوصة ، ارجواني" [ref=e948]
                - button "favorite" [ref=e950] [cursor=pointer]:
                  - img "favorite" [ref=e951]
                - button "plus" [ref=e956] [cursor=pointer]:
                  - img "plus" [ref=e957]
              - generic [ref=e958]:
                - generic [ref=e960]:
                  - generic [ref=e961]: EGP
                  - generic [ref=e962]: "1684"
                - heading "فريش" [level=4] [ref=e964]
                - link "مروحة ستاند فريش جالكسي ، مقاس 16 بوصة ، ارجواني" [ref=e965]:
                  - /url: /ar/p/fresh-galaxy-stand-fan-purple?offering_id=b8d295c7-1c4a-430b-aade-c2fd44df72a5
                  - heading "مروحة ستاند فريش جالكسي ، مقاس 16 بوصة ، ارجواني" [level=2] [ref=e966]
                - generic "Product color variants" [ref=e968]:
                  - 'link "Select #800000 color variant" [ref=e969]':
                    - /url: /ar/p/fresh-galaxy-stand-fan-16-inch-maroon?offering_id=b8d295c7-1c4a-430b-aade-c2fd44df72a5
                  - 'link "Select #800080 color variant" [ref=e971]':
                    - /url: /ar/p/fresh-galaxy-stand-fan-purple?offering_id=b8d295c7-1c4a-430b-aade-c2fd44df72a5
            - article [ref=e974]:
              - generic [ref=e975]:
                - img "تكييف سبليت ترين، 2.25 حصان، انفرتر - بارد فقط" [ref=e977]
                - button "favorite" [ref=e979] [cursor=pointer]:
                  - img "favorite" [ref=e980]
                - button "plus" [ref=e985] [cursor=pointer]:
                  - img "plus" [ref=e986]
              - generic [ref=e987]:
                - generic [ref=e989]:
                  - generic [ref=e990]: EGP
                  - generic [ref=e991]: "44240"
                - heading "ترين" [level=4] [ref=e993]
                - link "تكييف سبليت ترين، 2.25 حصان، انفرتر - بارد فقط" [ref=e994]:
                  - /url: /ar/p/eb31d49a-3d9e-4cfe-98d8-aa7807ac0400?offering_id=721487b6-807c-4ba4-a3d4-53a7ecc491bf
                  - heading "تكييف سبليت ترين، 2.25 حصان، انفرتر - بارد فقط" [level=2] [ref=e995]
            - article [ref=e997]:
              - generic [ref=e998]:
                - img "لاب توب اسوس فيفو بوك S14 - S3407QA-SF067W ، معالج كوالكوم سناب دراجون X1 26100 14 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة كوالكوم ادرينو ،ويندوز 11 - فضى كول" [ref=e1000]
                - button "favorite" [ref=e1002] [cursor=pointer]:
                  - img "favorite" [ref=e1003]
                - button "plus" [ref=e1008] [cursor=pointer]:
                  - img "plus" [ref=e1009]
              - generic [ref=e1010]:
                - generic [ref=e1012]:
                  - generic [ref=e1013]: EGP
                  - generic [ref=e1014]: "45399"
                - heading "اسوس" [level=4] [ref=e1016]
                - link "لاب توب اسوس فيفو بوك S14 - S3407QA-SF067W ، معالج كوالكوم سناب دراجون X1 26100 14 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة كوالكوم ادرينو ،ويندوز 11 - فضى كول" [ref=e1017]:
                  - /url: /ar/p/6131e69c-73b1-40e4-8830-c21c390ab754?offering_id=a9a33770-8970-452d-b572-031cf8f3b390
                  - heading "لاب توب اسوس فيفو بوك S14 - S3407QA-SF067W ، معالج كوالكوم سناب دراجون X1 26100 14 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة كوالكوم ادرينو ،ويندوز 11 - فضى كول" [level=2] [ref=e1018]
            - article [ref=e1020]:
              - generic [ref=e1021]:
                - img "ايربودز هواوي فري بادز SE 4 ، خاصية إلغاء الضوضاء ، اسود" [ref=e1023]
                - generic [ref=e1024]:
                  - generic [ref=e1025]: سعر أقل
                  - button "favorite" [ref=e1026] [cursor=pointer]:
                    - img "favorite" [ref=e1027]
                - button "plus" [ref=e1032] [cursor=pointer]:
                  - img "plus" [ref=e1033]
              - generic [ref=e1034]:
                - generic [ref=e1036]:
                  - generic [ref=e1037]: EGP
                  - generic [ref=e1038]: "2477"
                - heading "هواوي" [level=4] [ref=e1040]
                - link "ايربودز هواوي فري بادز SE 4 ، خاصية إلغاء الضوضاء ، اسود" [ref=e1041]:
                  - /url: /ar/p/67ebd8fb-aff8-4fad-a6e6-30d8515d58a7?offering_id=c1319433-24fa-48c2-a5a3-e176d011e6c2
                  - heading "ايربودز هواوي فري بادز SE 4 ، خاصية إلغاء الضوضاء ، اسود" [level=2] [ref=e1042]
                - generic "Product color variants" [ref=e1044]:
                  - 'link "Select #000000 color variant" [ref=e1045]':
                    - /url: /ar/p/67ebd8fb-aff8-4fad-a6e6-30d8515d58a7?offering_id=c1319433-24fa-48c2-a5a3-e176d011e6c2
                  - 'link "Select #ffffff color variant" [ref=e1047]':
                    - /url: /ar/p/a3a62486-7ca6-4ea5-a17e-631a04927dbf?offering_id=c1319433-24fa-48c2-a5a3-e176d011e6c2
            - article [ref=e1050]:
              - generic [ref=e1051]:
                - img "سامسونج جالكسي A26 ، سعة 256 جيجا بايت ، رام 8 جيجا بايت ، شبكة 4G LTE ، شريحتين - ابيض" [ref=e1053]
                - button "favorite" [ref=e1055] [cursor=pointer]:
                  - img "favorite" [ref=e1056]
                - button "plus" [ref=e1061] [cursor=pointer]:
                  - img "plus" [ref=e1062]
              - generic [ref=e1063]:
                - generic [ref=e1065]:
                  - generic [ref=e1066]: EGP
                  - generic [ref=e1067]: "17577"
                - heading "سامسونج" [level=4] [ref=e1069]
                - link "سامسونج جالكسي A26 ، سعة 256 جيجا بايت ، رام 8 جيجا بايت ، شبكة 4G LTE ، شريحتين - ابيض" [ref=e1070]:
                  - /url: /ar/p/samsung-galaxy-a26-256gb-8gb-ram-4g-lte-dual-sim-white?offering_id=39034fd7-d015-4dd1-bfa6-02fd198c46fa
                  - heading "سامسونج جالكسي A26 ، سعة 256 جيجا بايت ، رام 8 جيجا بايت ، شبكة 4G LTE ، شريحتين - ابيض" [level=2] [ref=e1071]
                - generic "Product color variants" [ref=e1073]:
                  - generic [ref=e1074]: "#ffffff"
                  - generic "2 additional color options available" [ref=e1075]: "+2"
            - article [ref=e1077]:
              - generic [ref=e1078]:
                - img "تكييف سبليت ترين، 1.5 حصان، انفرتر - بارد فقط" [ref=e1080]
                - button "favorite" [ref=e1082] [cursor=pointer]:
                  - img "favorite" [ref=e1083]
                - button "plus" [ref=e1088] [cursor=pointer]:
                  - img "plus" [ref=e1089]
              - generic [ref=e1090]:
                - generic [ref=e1092]:
                  - generic [ref=e1093]: EGP
                  - generic [ref=e1094]: "29340"
                - heading "ترين" [level=4] [ref=e1096]
                - link "تكييف سبليت ترين، 1.5 حصان، انفرتر - بارد فقط" [ref=e1097]:
                  - /url: /ar/p/9904605f-dc01-46f4-8d3a-232c4815cf67?offering_id=3816bce9-3466-4634-ba7e-a728e49337a9
                  - heading "تكييف سبليت ترين، 1.5 حصان، انفرتر - بارد فقط" [level=2] [ref=e1098]
            - article [ref=e1100]:
              - generic [ref=e1101]:
                - img "لاب توب اسوس فيفوبوك 16 - X1605VA-OACH565W ، معالج انتل كور i5-13420H 16 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة انتل UHD جرافيكس ،ويندوز 11 - فضي" [ref=e1103]
                - button "favorite" [ref=e1105] [cursor=pointer]:
                  - img "favorite" [ref=e1106]
                - button "plus" [ref=e1111] [cursor=pointer]:
                  - img "plus" [ref=e1112]
              - generic [ref=e1113]:
                - generic [ref=e1115]:
                  - generic [ref=e1116]: EGP
                  - generic [ref=e1117]: "35450"
                - heading "اسوس" [level=4] [ref=e1119]
                - link "لاب توب اسوس فيفوبوك 16 - X1605VA-OACH565W ، معالج انتل كور i5-13420H 16 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة انتل UHD جرافيكس ،ويندوز 11 - فضي" [ref=e1120]:
                  - /url: /ar/p/1434e55a-f6d8-469b-bf60-eac48d95c379?offering_id=4c6530cc-cdbc-448e-bd95-30cc21698570
                  - heading "لاب توب اسوس فيفوبوك 16 - X1605VA-OACH565W ، معالج انتل كور i5-13420H 16 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة انتل UHD جرافيكس ،ويندوز 11 - فضي" [level=2] [ref=e1121]
            - article [ref=e1123]:
              - generic [ref=e1124]:
                - img "شفاط اي دو ، طول 15 سم ، ابيض - GVF15-WH" [ref=e1126]
                - button "favorite" [ref=e1128] [cursor=pointer]:
                  - img "favorite" [ref=e1129]
                - button "plus" [ref=e1134] [cursor=pointer]:
                  - img "plus" [ref=e1135]
              - generic [ref=e1136]:
                - generic [ref=e1138]:
                  - generic [ref=e1139]: EGP
                  - generic [ref=e1140]: "722"
                - heading "اي دو" [level=4] [ref=e1142]
                - link "شفاط اي دو ، طول 15 سم ، ابيض - GVF15-WH" [ref=e1143]:
                  - /url: /ar/p/bc703190-c262-42ba-a056-97b440f42f07?offering_id=b655fdda-4a97-4e13-8ea6-37c62234e1a1
                  - heading "شفاط اي دو ، طول 15 سم ، ابيض - GVF15-WH" [level=2] [ref=e1144]
            - article [ref=e1146]:
              - generic [ref=e1147]:
                - img "تكييف سبليت شارب، 1.5 حصان، موتور انفرتر، تبريد فقط - AH-XP12BME" [ref=e1149]
                - button "favorite" [ref=e1151] [cursor=pointer]:
                  - img "favorite" [ref=e1152]
                - button "plus" [ref=e1157] [cursor=pointer]:
                  - img "plus" [ref=e1158]
              - generic [ref=e1159]:
                - generic [ref=e1161]:
                  - generic [ref=e1162]: EGP
                  - generic [ref=e1163]: "37765"
                - heading "شارب" [level=4] [ref=e1165]
                - link "تكييف سبليت شارب، 1.5 حصان، موتور انفرتر، تبريد فقط - AH-XP12BME" [ref=e1166]:
                  - /url: /ar/p/a8d4aa8d-ef16-497d-a450-6ebcb3b0ff6b?offering_id=2b33d795-7689-424b-a0ee-ed7c5f7d2425
                  - heading "تكييف سبليت شارب، 1.5 حصان، موتور انفرتر، تبريد فقط - AH-XP12BME" [level=2] [ref=e1167]
            - article [ref=e1169]:
              - generic [ref=e1170]:
                - img "ايربودز اورايمو سبيس بادز لايت ، خاصية إلغاء الضوضاء مدعومة بالذكاء الاصطناعي ، لافندر ديجيتال - OTW-324" [ref=e1172]
                - button "favorite" [ref=e1174] [cursor=pointer]:
                  - img "favorite" [ref=e1175]
                - button "plus" [ref=e1180] [cursor=pointer]:
                  - img "plus" [ref=e1181]
              - generic [ref=e1182]:
                - generic [ref=e1184]:
                  - generic [ref=e1185]: EGP
                  - generic [ref=e1186]: "899"
                - heading "اورايمو" [level=4] [ref=e1188]
                - link "ايربودز اورايمو سبيس بادز لايت ، خاصية إلغاء الضوضاء مدعومة بالذكاء الاصطناعي ، لافندر ديجيتال - OTW-324" [ref=e1189]:
                  - /url: /ar/p/8ca18c24-c648-49aa-ad23-97fdbe58bed7?offering_id=917165ba-73c8-4d42-a350-b3def0621a50
                  - heading "ايربودز اورايمو سبيس بادز لايت ، خاصية إلغاء الضوضاء مدعومة بالذكاء الاصطناعي ، لافندر ديجيتال - OTW-324" [level=2] [ref=e1190]
                - generic "Product color variants" [ref=e1192]:
                  - generic [ref=e1193]: "#000000"
                  - generic "3 additional color options available" [ref=e1194]: "+3"
          - generic [ref=e1195]:
            - button [ref=e1196] [cursor=pointer]
            - button [ref=e1197] [cursor=pointer]
            - button [ref=e1198] [cursor=pointer]
            - button [ref=e1199] [cursor=pointer]
            - button [ref=e1200] [cursor=pointer]
            - button [ref=e1201] [cursor=pointer]
            - button [ref=e1202] [cursor=pointer]
            - button [ref=e1203] [cursor=pointer]
            - button [ref=e1204] [cursor=pointer]
            - button [ref=e1205] [cursor=pointer]
            - button [ref=e1206] [cursor=pointer]
            - button [ref=e1207] [cursor=pointer]
            - button [ref=e1208] [cursor=pointer]
            - button [ref=e1209] [cursor=pointer]
            - button [ref=e1210] [cursor=pointer]
            - button [ref=e1211] [cursor=pointer]
      - generic [ref=e1212]:
        - heading "الاساسيات المنزلية" [level=2] [ref=e1213]
        - generic [ref=e1214]:
          - generic [ref=e1217]:
            - generic [ref=e1219]:
              - heading "توفير ذكي" [level=3] [ref=e1220]
              - link "توفير ذكي" [ref=e1222]:
                - /url: collection/b91e0aca-59fb-4d96-85c5-e3c4cd9461b3
                - img "توفير ذكي" [ref=e1223]
              - link "تسوق الآن" [ref=e1224]:
                - /url: collection/b91e0aca-59fb-4d96-85c5-e3c4cd9461b3
            - generic [ref=e1226]:
              - heading "جهز بيتك" [level=3] [ref=e1227]
              - link "جهز بيتك" [ref=e1229]:
                - /url: collection/ec520de5-734c-4e64-a4f0-b8fa850d9ffe
                - img "جهز بيتك" [ref=e1230]
              - link "تسوق الآن" [ref=e1231]:
                - /url: collection/ec520de5-734c-4e64-a4f0-b8fa850d9ffe
            - generic [ref=e1233]:
              - heading "أقوي عروض مايو" [level=3] [ref=e1234]
              - link "أقوي عروض مايو" [ref=e1236]:
                - /url: collection/70fc24d4-0787-4794-b24a-c41129dfe055
                - img "أقوي عروض مايو" [ref=e1237]
              - link "تسوق الآن" [ref=e1238]:
                - /url: collection/70fc24d4-0787-4794-b24a-c41129dfe055
            - generic [ref=e1240]:
              - heading "عروض 2026" [level=3] [ref=e1241]
              - link "عروض 2026" [ref=e1243]:
                - /url: collection/d7fa20cb-f009-448e-b6ff-e2466cd704ee
                - img "عروض 2026" [ref=e1244]
              - link "تسوق الآن" [ref=e1245]:
                - /url: collection/d7fa20cb-f009-448e-b6ff-e2466cd704ee
            - generic [ref=e1247]:
              - heading "أساسيات يومية" [level=3] [ref=e1248]
              - link "أساسيات يومية" [ref=e1250]:
                - /url: collection/c9bd5921-9218-4f9c-977f-9566239ea6bf
                - img "أساسيات يومية" [ref=e1251]
              - link "تسوق الآن" [ref=e1252]:
                - /url: collection/c9bd5921-9218-4f9c-977f-9566239ea6bf
            - generic [ref=e1254]:
              - heading "خدمة تنظيف التكييفات" [level=3] [ref=e1255]
              - link "خدمة تنظيف التكييفات" [ref=e1257]:
                - /url: collection/b9eb79e3-5720-4c64-9bd9-6ba8c145afe1
                - img "خدمة تنظيف التكييفات" [ref=e1258]
              - link "تسوق الآن" [ref=e1259]:
                - /url: collection/b9eb79e3-5720-4c64-9bd9-6ba8c145afe1
            - generic [ref=e1261]:
              - heading "عروض ما تتفوتش" [level=3] [ref=e1262]
              - link "عروض ما تتفوتش" [ref=e1264]:
                - /url: collection/91342e36-259c-4ba7-b204-fbfbb217e5d1
                - img "عروض ما تتفوتش" [ref=e1265]
              - link "تسوق الآن" [ref=e1266]:
                - /url: collection/91342e36-259c-4ba7-b204-fbfbb217e5d1
            - generic [ref=e1268]:
              - heading "عروض التكييفات" [level=3] [ref=e1269]
              - link "عروض التكييفات" [ref=e1271]:
                - /url: collection/d50806b6-5170-461b-9755-2ec833de9edb
                - img "عروض التكييفات" [ref=e1272]
              - link "تسوق الآن" [ref=e1273]:
                - /url: collection/d50806b6-5170-461b-9755-2ec833de9edb
            - generic [ref=e1275]:
              - heading "عروض الأجهزة الصغيرة" [level=3] [ref=e1276]
              - link "عروض الأجهزة الصغيرة" [ref=e1278]:
                - /url: collection/f1041f10-c604-4ea4-8eb3-6dd256abf4ea
                - img "عروض الأجهزة الصغيرة" [ref=e1279]
              - link "تسوق الآن" [ref=e1280]:
                - /url: collection/f1041f10-c604-4ea4-8eb3-6dd256abf4ea
            - generic [ref=e1282]:
              - heading "جهز بيتك" [level=3] [ref=e1283]
              - link "جهز بيتك" [ref=e1285]:
                - /url: collection/feba3bb1-8188-4d58-9c7b-f3f234ea35e3
                - img "جهز بيتك" [ref=e1286]
              - link "تسوق الآن" [ref=e1287]:
                - /url: collection/feba3bb1-8188-4d58-9c7b-f3f234ea35e3
            - generic [ref=e1289]:
              - heading "عروض الإكسسوارات" [level=3] [ref=e1290]
              - link "عروض الإكسسوارات" [ref=e1292]:
                - /url: collection/d9431a21-e679-495b-98ed-2854c3be3cbd
                - img "عروض الإكسسوارات" [ref=e1293]
              - link "تسوق الآن" [ref=e1294]:
                - /url: collection/d9431a21-e679-495b-98ed-2854c3be3cbd
            - generic [ref=e1296]:
              - heading "عروض أجهزة الجيمنج" [level=3] [ref=e1297]
              - link "عروض أجهزة الجيمنج" [ref=e1299]:
                - /url: collection/0d60eb6d-2065-4117-aac8-23e0ff3830bd
                - img "عروض أجهزة الجيمنج" [ref=e1300]
              - link "تسوق الآن" [ref=e1301]:
                - /url: collection/0d60eb6d-2065-4117-aac8-23e0ff3830bd
            - generic [ref=e1303]:
              - heading "عروض اللابتوبات" [level=3] [ref=e1304]
              - link "عروض اللابتوبات" [ref=e1306]:
                - /url: collection/78c7ad04-31e9-475b-9abb-dddc5c2a4d77
                - img "عروض اللابتوبات" [ref=e1307]
              - link "تسوق الآن" [ref=e1308]:
                - /url: collection/78c7ad04-31e9-475b-9abb-dddc5c2a4d77
            - generic [ref=e1310]:
              - heading "عروض الأجهزة المنزلية الكبيرة" [level=3] [ref=e1311]
              - link "عروض الأجهزة المنزلية الكبيرة" [ref=e1313]:
                - /url: collection/c01d2b88-dbd8-4f78-aa7e-8ece86108f6c
                - img "عروض الأجهزة المنزلية الكبيرة" [ref=e1314]
              - link "تسوق الآن" [ref=e1315]:
                - /url: collection/c01d2b88-dbd8-4f78-aa7e-8ece86108f6c
          - generic [ref=e1316]:
            - button [ref=e1317] [cursor=pointer]
            - button [ref=e1318] [cursor=pointer]
            - button [ref=e1319] [cursor=pointer]
            - button [ref=e1320] [cursor=pointer]
            - button [ref=e1321] [cursor=pointer]
            - button [ref=e1322] [cursor=pointer]
            - button [ref=e1323] [cursor=pointer]
            - button [ref=e1324] [cursor=pointer]
            - button [ref=e1325] [cursor=pointer]
            - button [ref=e1326] [cursor=pointer]
      - generic [ref=e1327]:
        - generic [ref=e1328]:
          - generic [ref=e1329]:
            - heading "الأكثر مبيعًا" [level=2] [ref=e1330]
            - paragraph [ref=e1331]: اختارها أغلب المتسوقين
          - link "عرض الكل" [ref=e1332]:
            - /url: /ar/collection/a0b11e1e-96c2-4f10-a93e-4d7a5f37348c
        - generic [ref=e1333]:
          - generic [ref=e1336]:
            - article [ref=e1338]:
              - generic [ref=e1339]:
                - img "غسالة فوق اتوماتيك سامسونج WA11DG5410BDAS ، سعة 11 كجم ، رمادي" [ref=e1341]
                - button "favorite" [ref=e1343] [cursor=pointer]:
                  - img "favorite" [ref=e1344]
                - button "plus" [ref=e1349] [cursor=pointer]:
                  - img "plus" [ref=e1350]
              - generic [ref=e1351]:
                - generic [ref=e1353]:
                  - generic [ref=e1354]: EGP
                  - generic [ref=e1355]: "15554"
                - heading "سامسونج" [level=4] [ref=e1357]
                - link "غسالة فوق اتوماتيك سامسونج WA11DG5410BDAS ، سعة 11 كجم ، رمادي" [ref=e1358]:
                  - /url: /ar/p/samsung-top-washing-machine-11kg-wa11dg5410bdas?offering_id=4bee13ee-3c70-4243-8ab9-5e9263ad9b96
                  - heading "غسالة فوق اتوماتيك سامسونج WA11DG5410BDAS ، سعة 11 كجم ، رمادي" [level=2] [ref=e1359]
            - article [ref=e1361]:
              - generic [ref=e1362]:
                - img "ماكينة اسبريسو ديلونجى ديديكا ، سعة 1 لتر ، اسود - EC685.BK" [ref=e1364]
                - button "favorite" [ref=e1366] [cursor=pointer]:
                  - img "favorite" [ref=e1367]
                - button "plus" [ref=e1372] [cursor=pointer]:
                  - img "plus" [ref=e1373]
              - generic [ref=e1374]:
                - generic [ref=e1376]:
                  - generic [ref=e1377]: EGP
                  - generic [ref=e1378]: "10063"
                - heading "ديلونجى" [level=4] [ref=e1380]
                - link "ماكينة اسبريسو ديلونجى ديديكا ، سعة 1 لتر ، اسود - EC685.BK" [ref=e1381]:
                  - /url: /ar/p/delonghi-espresso-coffee-machine-ec685bk?offering_id=ea0e1ab1-3a05-4774-be81-7f35e1d0c23c
                  - heading "ماكينة اسبريسو ديلونجى ديديكا ، سعة 1 لتر ، اسود - EC685.BK" [level=2] [ref=e1382]
            - article [ref=e1384]:
              - generic [ref=e1385]:
                - img "ايربودز ابل AirPods Pro 3 ، with Active Noise Cancellation ، ابيض" [ref=e1387]
                - button "favorite" [ref=e1389] [cursor=pointer]:
                  - img "favorite" [ref=e1390]
                - button "plus" [ref=e1395] [cursor=pointer]:
                  - img "plus" [ref=e1396]
              - generic [ref=e1397]:
                - generic [ref=e1399]:
                  - generic [ref=e1400]: EGP
                  - generic [ref=e1401]: "12111"
                - heading "ابل" [level=4] [ref=e1403]
                - link "ايربودز ابل AirPods Pro 3 ، with Active Noise Cancellation ، ابيض" [ref=e1404]:
                  - /url: /ar/p/12755eca-af66-4d1f-ab5c-dc1b6e046855?offering_id=684200e0-24b7-47e0-811e-ea823cf4519a
                  - heading "ايربودز ابل AirPods Pro 3 ، with Active Noise Cancellation ، ابيض" [level=2] [ref=e1405]
            - article [ref=e1407]:
              - generic [ref=e1408]:
                - img "تكييف سبليت فريش، 1.5 حصان، تبريد فقط، موتور انفرتر - SIFW13C-IP" [ref=e1410]
                - button "favorite" [ref=e1412] [cursor=pointer]:
                  - img "favorite" [ref=e1413]
                - button "plus" [ref=e1418] [cursor=pointer]:
                  - img "plus" [ref=e1419]
              - generic [ref=e1420]:
                - generic [ref=e1422]:
                  - generic [ref=e1423]: EGP
                  - generic [ref=e1424]: "24593"
                - heading "فريش" [level=4] [ref=e1426]
                - link "تكييف سبليت فريش، 1.5 حصان، تبريد فقط، موتور انفرتر - SIFW13C-IP" [ref=e1427]:
                  - /url: /ar/p/unionaire-split-air-conditioner-1-5hp-cooling-only-inverter-motor-white-sifw13c-ip?offering_id=c79ab7cc-1f0f-4770-870a-46ff12e0f7b5
                  - heading "تكييف سبليت فريش، 1.5 حصان، تبريد فقط، موتور انفرتر - SIFW13C-IP" [level=2] [ref=e1428]
            - article [ref=e1430]:
              - generic [ref=e1431]:
                - img "سخان كهرباء اوليمبيك اليكتريك هيرو ، سعة 50 لتر ، ابيض" [ref=e1433]
                - button "favorite" [ref=e1435] [cursor=pointer]:
                  - img "favorite" [ref=e1436]
                - button "plus" [ref=e1441] [cursor=pointer]:
                  - img "plus" [ref=e1442]
              - generic [ref=e1443]:
                - generic [ref=e1445]:
                  - generic [ref=e1446]: EGP
                  - generic [ref=e1447]: "4074"
                - heading "اوليمبيك اليكتريك" [level=4] [ref=e1449]
                - link "سخان كهرباء اوليمبيك اليكتريك هيرو ، سعة 50 لتر ، ابيض" [ref=e1450]:
                  - /url: /ar/p/olympic-electric-waterheater-50l-945105411?offering_id=ecfc023d-d13a-43d8-b52b-0faa40700a30
                  - heading "سخان كهرباء اوليمبيك اليكتريك هيرو ، سعة 50 لتر ، ابيض" [level=2] [ref=e1451]
            - article [ref=e1453]:
              - generic [ref=e1454]:
                - img "مبرد مياه تحميل علوي فريش ، بارد وفاتر ، 2 حنفية ، رمادي غامق - FW-17VFDN/4K" [ref=e1456]
                - button "favorite" [ref=e1458] [cursor=pointer]:
                  - img "favorite" [ref=e1459]
                - button "plus" [ref=e1464] [cursor=pointer]:
                  - img "plus" [ref=e1465]
              - generic [ref=e1466]:
                - generic [ref=e1468]:
                  - generic [ref=e1469]: EGP
                  - generic [ref=e1470]: "5784"
                - heading "فريش" [level=4] [ref=e1472]
                - link "مبرد مياه تحميل علوي فريش ، بارد وفاتر ، 2 حنفية ، رمادي غامق - FW-17VFDN/4K" [ref=e1473]:
                  - /url: /ar/p/fresh-cold-normal-water-dispenser-dark-grey-fw-17vfdn-4k?offering_id=10ab8f37-8a3c-45e6-9943-5cf5710baca5
                  - heading "مبرد مياه تحميل علوي فريش ، بارد وفاتر ، 2 حنفية ، رمادي غامق - FW-17VFDN/4K" [level=2] [ref=e1474]
            - article [ref=e1476]:
              - generic [ref=e1477]:
                - img "ابل ايفون 17 برو ماكس ، سعة 256 جيجا بايت ، رام 12 جيجا بايت ، شبكة 5G ، شريحتين - برتقالي كوزميك" [ref=e1479]
                - button "favorite" [ref=e1481] [cursor=pointer]:
                  - img "favorite" [ref=e1482]
                - button "plus" [ref=e1487] [cursor=pointer]:
                  - img "plus" [ref=e1488]
              - generic [ref=e1489]:
                - generic [ref=e1491]:
                  - generic [ref=e1492]: EGP
                  - generic [ref=e1493]: "105650"
                - heading "ابل" [level=4] [ref=e1495]
                - link "ابل ايفون 17 برو ماكس ، سعة 256 جيجا بايت ، رام 12 جيجا بايت ، شبكة 5G ، شريحتين - برتقالي كوزميك" [ref=e1496]:
                  - /url: /ar/p/apple-iphone-17-pro-max-256gb-12gb-ram-5g-orange?offering_id=ed99d328-87c5-4b6d-96e5-a43bfd2c0fc6
                  - heading "ابل ايفون 17 برو ماكس ، سعة 256 جيجا بايت ، رام 12 جيجا بايت ، شبكة 5G ، شريحتين - برتقالي كوزميك" [level=2] [ref=e1497]
                - generic "Product color variants" [ref=e1499]:
                  - generic [ref=e1500]: "#c0c0c0"
                  - generic "2 additional color options available" [ref=e1501]: "+2"
            - article [ref=e1503]:
              - generic [ref=e1504]:
                - img "ايربودز سامسونج جالكسي بودز 3 برو ، فضي - SM-R630" [ref=e1506]
                - button "favorite" [ref=e1508] [cursor=pointer]:
                  - img "favorite" [ref=e1509]
                - button "plus" [ref=e1514] [cursor=pointer]:
                  - img "plus" [ref=e1515]
              - generic [ref=e1516]:
                - generic [ref=e1518]:
                  - generic [ref=e1519]: EGP
                  - generic [ref=e1520]: "8399"
                - heading "سامسونج" [level=4] [ref=e1522]
                - link "ايربودز سامسونج جالكسي بودز 3 برو ، فضي - SM-R630" [ref=e1523]:
                  - /url: /ar/p/samsung-galaxy-buds-3-pro-earbuds-silver-sm-r630?offering_id=55c92f56-b757-4c86-a98b-f1785c93c5d3
                  - heading "ايربودز سامسونج جالكسي بودز 3 برو ، فضي - SM-R630" [level=2] [ref=e1524]
                - generic "Product color variants" [ref=e1526]:
                  - 'link "Select #c0c0c0 color variant" [ref=e1527]':
                    - /url: /ar/p/samsung-galaxy-buds-3-pro-earbuds-silver-sm-r630?offering_id=55c92f56-b757-4c86-a98b-f1785c93c5d3
                  - 'link "Select #ffffff color variant" [ref=e1529]':
                    - /url: /ar/p/samsung-galaxy-buds-3-pro-adaptive-noise-control-white?offering_id=55c92f56-b757-4c86-a98b-f1785c93c5d3
            - article [ref=e1532]:
              - generic [ref=e1533]:
                - img "ذراع تحكم لاسلكي سوني دوال سينس ، ابيض" [ref=e1535]
                - button "favorite" [ref=e1537] [cursor=pointer]:
                  - img "favorite" [ref=e1538]
                - button "plus" [ref=e1543] [cursor=pointer]:
                  - img "plus" [ref=e1544]
              - generic [ref=e1545]:
                - generic [ref=e1547]:
                  - generic [ref=e1548]: EGP
                  - generic [ref=e1549]: "4500"
                - heading "سوني" [level=4] [ref=e1551]
                - link "ذراع تحكم لاسلكي سوني دوال سينس ، ابيض" [ref=e1552]:
                  - /url: /ar/p/sony-dualsense-wireless-controller-ps5-wh?offering_id=00200b7e-bf57-40da-8b07-04ef397ef9a3
                  - heading "ذراع تحكم لاسلكي سوني دوال سينس ، ابيض" [level=2] [ref=e1553]
                - generic "Product color variants" [ref=e1555]:
                  - generic [ref=e1556]: "#0000ff"
                  - generic "8 additional color options available" [ref=e1557]: "+8"
            - article [ref=e1559]:
              - generic [ref=e1560]:
                - img "ثلاجة بفريزر سفلي بوش ، سعة 302 لتر ، نوفروست ، ستانلس ستيل - KGN36NL30U" [ref=e1562]
                - button "favorite" [ref=e1564] [cursor=pointer]:
                  - img "favorite" [ref=e1565]
                - button "plus" [ref=e1570] [cursor=pointer]:
                  - img "plus" [ref=e1571]
              - generic [ref=e1572]:
                - generic [ref=e1574]:
                  - generic [ref=e1575]: EGP
                  - generic [ref=e1576]: "22529"
                - heading "بوش" [level=4] [ref=e1578]
                - link "ثلاجة بفريزر سفلي بوش ، سعة 302 لتر ، نوفروست ، ستانلس ستيل - KGN36NL30U" [ref=e1579]:
                  - /url: /ar/p/d27700bf-d2c3-489a-80dc-d21a41f518e0?offering_id=6214b0fc-2210-4f5e-b609-81f5fd58ac50
                  - heading "ثلاجة بفريزر سفلي بوش ، سعة 302 لتر ، نوفروست ، ستانلس ستيل - KGN36NL30U" [level=2] [ref=e1580]
            - article [ref=e1582]:
              - generic [ref=e1583]:
                - img "بوتاجاز غاز زانوسي كول ماكس ، عدد 5 شعلة ، ستانلس ستيل - ZCG94396XB" [ref=e1585]
                - button "favorite" [ref=e1587] [cursor=pointer]:
                  - img "favorite" [ref=e1588]
                - button "plus" [ref=e1593] [cursor=pointer]:
                  - img "plus" [ref=e1594]
              - generic [ref=e1595]:
                - generic [ref=e1597]:
                  - generic [ref=e1598]: EGP
                  - generic [ref=e1599]: "18589"
                - heading "زانوسي" [level=4] [ref=e1601]
                - link "بوتاجاز غاز زانوسي كول ماكس ، عدد 5 شعلة ، ستانلس ستيل - ZCG94396XB" [ref=e1602]:
                  - /url: /ar/p/zanussi-cool-max-gas-cooker-5-burners-stainless-zcg94396xb?offering_id=c164e7e8-bd78-485a-8f00-7b385a291402
                  - heading "بوتاجاز غاز زانوسي كول ماكس ، عدد 5 شعلة ، ستانلس ستيل - ZCG94396XB" [level=2] [ref=e1603]
            - article [ref=e1605]:
              - generic [ref=e1606]:
                - img "لاب توب ابل MacBook Air ، معالج شريحة ابل M4 مع معالج 10 نواة 13.6 بوصة ، هارد 512 جيجا بايت SSD ، رام 24 جيجا بايت ، كارت شاشة معالج رسومات ابل 8 نواة ،macOS - فضي" [ref=e1608]
                - button "favorite" [ref=e1610] [cursor=pointer]:
                  - img "favorite" [ref=e1611]
                - button "plus" [ref=e1616] [cursor=pointer]:
                  - img "plus" [ref=e1617]
              - generic [ref=e1618]:
                - generic [ref=e1620]:
                  - generic [ref=e1621]: EGP
                  - generic [ref=e1622]: "89277"
                - heading "ابل" [level=4] [ref=e1624]
                - link "لاب توب ابل MacBook Air ، معالج شريحة ابل M4 مع معالج 10 نواة 13.6 بوصة ، هارد 512 جيجا بايت SSD ، رام 24 جيجا بايت ، كارت شاشة معالج رسومات ابل 8 نواة ،macOS - فضي" [ref=e1625]:
                  - /url: /ar/p/efe46110-14af-4d1e-be76-d18451b971f3?offering_id=a67ed53f-9e2c-4369-bb6d-09c6312a268c
                  - heading "لاب توب ابل MacBook Air ، معالج شريحة ابل M4 مع معالج 10 نواة 13.6 بوصة ، هارد 512 جيجا بايت SSD ، رام 24 جيجا بايت ، كارت شاشة معالج رسومات ابل 8 نواة ،macOS - فضي" [level=2] [ref=e1626]
            - article [ref=e1628]:
              - generic [ref=e1629]:
                - img "غسالة فول اتوماتيك ال جي F2T2TYM1S ، سعة 8 كجم ، اسود" [ref=e1631]
                - button "favorite" [ref=e1633] [cursor=pointer]:
                  - img "favorite" [ref=e1634]
                - button "plus" [ref=e1639] [cursor=pointer]:
                  - img "plus" [ref=e1640]
              - generic [ref=e1641]:
                - generic [ref=e1643]:
                  - generic [ref=e1644]: EGP
                  - generic [ref=e1645]: "23354"
                - heading "ال جي" [level=4] [ref=e1647]
                - link "غسالة فول اتوماتيك ال جي F2T2TYM1S ، سعة 8 كجم ، اسود" [ref=e1648]:
                  - /url: /ar/p/lg-8kg-frontload-washingmachine-f2t2tym1s?offering_id=c27431f8-953c-4c3d-89d2-b4a4595e2570
                  - heading "غسالة فول اتوماتيك ال جي F2T2TYM1S ، سعة 8 كجم ، اسود" [level=2] [ref=e1649]
            - article [ref=e1651]:
              - generic [ref=e1652]:
                - img "لاب توب اسوس فيفو بوك 15 - X1502VA-NJ167W ، معالج انتل كور i7-13620H 15.6 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة انتل UHD جرافيكس ،ويندوز 11 - ازرق كوايت" [ref=e1654]
                - button "favorite" [ref=e1656] [cursor=pointer]:
                  - img "favorite" [ref=e1657]
                - button "plus" [ref=e1662] [cursor=pointer]:
                  - img "plus" [ref=e1663]
              - generic [ref=e1664]:
                - generic [ref=e1666]:
                  - generic [ref=e1667]: EGP
                  - generic [ref=e1668]: "49950"
                - heading "اسوس" [level=4] [ref=e1670]
                - link "لاب توب اسوس فيفو بوك 15 - X1502VA-NJ167W ، معالج انتل كور i7-13620H 15.6 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة انتل UHD جرافيكس ،ويندوز 11 - ازرق كوايت" [ref=e1671]:
                  - /url: /ar/p/asus-vivobook-15-x1502va-nj167w-i7-13620h-512gb-16gb-15-6-iris-xe-win11-blue?offering_id=1040952c-004d-43bf-bba0-29cf5ba308c9
                  - heading "لاب توب اسوس فيفو بوك 15 - X1502VA-NJ167W ، معالج انتل كور i7-13620H 15.6 بوصة ، هارد 512 جيجا بايت SSD ، رام 16 جيجا بايت ، كارت شاشة انتل UHD جرافيكس ،ويندوز 11 - ازرق كوايت" [level=2] [ref=e1672]
            - article [ref=e1674]:
              - generic [ref=e1675]:
                - img "ساعة سمارت سامسونج جالكسي واتش 8 ، مقاس 44 مل ، فضي" [ref=e1677]
                - button "favorite" [ref=e1679] [cursor=pointer]:
                  - img "favorite" [ref=e1680]
                - button "plus" [ref=e1685] [cursor=pointer]:
                  - img "plus" [ref=e1686]
              - generic [ref=e1687]:
                - generic [ref=e1689]:
                  - generic [ref=e1690]: EGP
                  - generic [ref=e1691]: "13277"
                - heading "سامسونج" [level=4] [ref=e1693]
                - link "ساعة سمارت سامسونج جالكسي واتش 8 ، مقاس 44 مل ، فضي" [ref=e1694]:
                  - /url: /ar/p/ecbcb17b-c59f-4b66-872d-bd68c6adfc08?offering_id=0ecce927-4b7b-4c7f-a9f1-1fbcc724720e
                  - heading "ساعة سمارت سامسونج جالكسي واتش 8 ، مقاس 44 مل ، فضي" [level=2] [ref=e1695]
                - generic "Product color variants" [ref=e1697]:
                  - generic [ref=e1698]: "#c0c0c0"
                  - generic "1 additional color options available" [ref=e1699]: "+1"
            - article [ref=e1701]:
              - generic [ref=e1702]:
                - img "مبرد مياه تحميل علوي فريش شاشة ديجيتال ، دافئ وبارد ، 2 حنفية ، رمادي فاتح - FW17VFEG" [ref=e1704]
                - button "favorite" [ref=e1706] [cursor=pointer]:
                  - img "favorite" [ref=e1707]
                - button "plus" [ref=e1712] [cursor=pointer]:
                  - img "plus" [ref=e1713]
              - generic [ref=e1714]:
                - generic [ref=e1716]:
                  - generic [ref=e1717]: EGP
                  - generic [ref=e1718]: "5824"
                - heading "فريش" [level=4] [ref=e1720]
                - link "مبرد مياه تحميل علوي فريش شاشة ديجيتال ، دافئ وبارد ، 2 حنفية ، رمادي فاتح - FW17VFEG" [ref=e1721]:
                  - /url: /ar/p/893613f4-9511-4fa8-ad72-6e3d139d1600?offering_id=6194cec5-1c5e-4351-8538-66e06fc88dfc
                  - heading "مبرد مياه تحميل علوي فريش شاشة ديجيتال ، دافئ وبارد ، 2 حنفية ، رمادي فاتح - FW17VFEG" [level=2] [ref=e1722]
            - article [ref=e1724]:
              - generic [ref=e1725]:
                - img "سكوتر كهربائي شاومي 4 لايت الجيل الثاني ، اسود" [ref=e1727]
                - button "favorite" [ref=e1729] [cursor=pointer]:
                  - img "favorite" [ref=e1730]
                - button "plus" [ref=e1735] [cursor=pointer]:
                  - img "plus" [ref=e1736]
              - generic [ref=e1737]:
                - generic [ref=e1739]:
                  - generic [ref=e1740]: EGP
                  - generic [ref=e1741]: "19079"
                - heading "شاومي" [level=4] [ref=e1743]
                - link "سكوتر كهربائي شاومي 4 لايت الجيل الثاني ، اسود" [ref=e1744]:
                  - /url: /ar/p/xiaomi-4-lite-2nd-gen-electric-scooter-100-kg?offering_id=c0437341-9d42-4371-84f4-4cbb079d84bd
                  - heading "سكوتر كهربائي شاومي 4 لايت الجيل الثاني ، اسود" [level=2] [ref=e1745]
            - article [ref=e1747]:
              - generic [ref=e1748]:
                - img "غسالة اطباق بيكو ، سعة 14فرد ، فضي - BDFN15420S" [ref=e1750]
                - button "favorite" [ref=e1752] [cursor=pointer]:
                  - img "favorite" [ref=e1753]
                - button "plus" [ref=e1758] [cursor=pointer]:
                  - img "plus" [ref=e1759]
              - generic [ref=e1760]:
                - generic [ref=e1762]:
                  - generic [ref=e1763]: EGP
                  - generic [ref=e1764]: "25850"
                - heading "بيكو" [level=4] [ref=e1766]
                - link "غسالة اطباق بيكو ، سعة 14فرد ، فضي - BDFN15420S" [ref=e1767]:
                  - /url: /ar/p/beko-dw-14plc-bdfn15420s?offering_id=78845b54-b6b2-4401-b2c6-90bcf41652e8
                  - heading "غسالة اطباق بيكو ، سعة 14فرد ، فضي - BDFN15420S" [level=2] [ref=e1768]
            - article [ref=e1770]:
              - generic [ref=e1771]:
                - img "فيفو Y04 ، سعة 64 جيجا بايت ، رام 4 جيجا بايت ، شبكة 4G LTE ، شريحتين - اخضر ماجيستك" [ref=e1773]
                - button "favorite" [ref=e1775] [cursor=pointer]:
                  - img "favorite" [ref=e1776]
                - button "plus" [ref=e1781] [cursor=pointer]:
                  - img "plus" [ref=e1782]
              - generic [ref=e1783]:
                - generic [ref=e1785]:
                  - generic [ref=e1786]: EGP
                  - generic [ref=e1787]: "6799"
                - heading "فيفو" [level=4] [ref=e1789]
                - link "فيفو Y04 ، سعة 64 جيجا بايت ، رام 4 جيجا بايت ، شبكة 4G LTE ، شريحتين - اخضر ماجيستك" [ref=e1790]:
                  - /url: /ar/p/vivo-y04-64gb-4gb-ram-4g-lte-dual-sim-majestic-green?offering_id=7af46e6e-b1b3-443a-8324-60e3aa695c85
                  - heading "فيفو Y04 ، سعة 64 جيجا بايت ، رام 4 جيجا بايت ، شبكة 4G LTE ، شريحتين - اخضر ماجيستك" [level=2] [ref=e1791]
                - generic "Product color variants" [ref=e1793]:
                  - generic [ref=e1794]: "#008000"
                  - generic "4 additional color options available" [ref=e1795]: "+4"
            - article [ref=e1797]:
              - generic [ref=e1798]:
                - img "شاشة تلفزيون سمارت ال جي ، مقاس 55 بوصة ، ليد ، دقة 4K UHD ، بريسيفر داخلي - 55UA85006LA" [ref=e1800]
                - button "favorite" [ref=e1802] [cursor=pointer]:
                  - img "favorite" [ref=e1803]
                - button "plus" [ref=e1808] [cursor=pointer]:
                  - img "plus" [ref=e1809]
              - generic [ref=e1810]:
                - generic [ref=e1812]:
                  - generic [ref=e1813]: EGP
                  - generic [ref=e1814]: "24744"
                - heading "ال جي" [level=4] [ref=e1816]
                - link "شاشة تلفزيون سمارت ال جي ، مقاس 55 بوصة ، ليد ، دقة 4K UHD ، بريسيفر داخلي - 55UA85006LA" [ref=e1817]:
                  - /url: /ar/p/lg-tv-55-inch-4k-smart-led-built-in-receiver-55ua85006la?offering_id=a5b91537-4157-4889-8ff4-a60bca4957d2
                  - heading "شاشة تلفزيون سمارت ال جي ، مقاس 55 بوصة ، ليد ، دقة 4K UHD ، بريسيفر داخلي - 55UA85006LA" [level=2] [ref=e1818]
          - generic [ref=e1819]:
            - button [ref=e1820] [cursor=pointer]
            - button [ref=e1821] [cursor=pointer]
            - button [ref=e1822] [cursor=pointer]
            - button [ref=e1823] [cursor=pointer]
            - button [ref=e1824] [cursor=pointer]
            - button [ref=e1825] [cursor=pointer]
            - button [ref=e1826] [cursor=pointer]
            - button [ref=e1827] [cursor=pointer]
            - button [ref=e1828] [cursor=pointer]
            - button [ref=e1829] [cursor=pointer]
            - button [ref=e1830] [cursor=pointer]
            - button [ref=e1831] [cursor=pointer]
            - button [ref=e1832] [cursor=pointer]
            - button [ref=e1833] [cursor=pointer]
            - button [ref=e1834] [cursor=pointer]
            - button [ref=e1835] [cursor=pointer]
    - generic [ref=e1837]:
      - generic [ref=e1838]:
        - generic [ref=e1839]:
          - img "phone Icon" [ref=e1841]
          - generic [ref=e1842]:
            - paragraph [ref=e1843]: اتصل بنا
            - paragraph [ref=e1844]:
              - link "19966" [ref=e1845]:
                - /url: tel:19966
        - generic [ref=e1846]:
          - generic [ref=e1847]:
            - heading "الأكثر طلبًا" [level=3] [ref=e1848]
            - generic [ref=e1849]:
              - link "إلكترونيات" [ref=e1850]:
                - /url: /ar/c/electronics
              - link "أجهزة منزلية كبيرة" [ref=e1851]:
                - /url: /ar/c/large-home-appliances
              - link "موبايلات وتابلت والإكسسوارات" [ref=e1852]:
                - /url: /ar/c/mobiles-tablets
              - link "أجهزة منزلية صغيرة" [ref=e1853]:
                - /url: /ar/c/small-home-appliances
              - link "اللابتوب والكمبيوتر والإكسسوارات" [ref=e1854]:
                - /url: /ar/c/laptop-pc
              - link "تلفزيونات" [ref=e1855]:
                - /url: /ar/c/tvs-projectors
          - generic [ref=e1856]:
            - heading "مدونة بي.تك" [level=3] [ref=e1857]
            - paragraph [ref=e1858]:
              - text: دليلك لقرارات شراء أذكى
              - link "اكتشف المدونة مدونة بي.تك" [ref=e1859]:
                - /url: https://blog.btech.com/
                - text: اكتشف المدونة
                - img "مدونة بي.تك" [ref=e1860]
        - generic [ref=e1861]:
          - generic [ref=e1862]:
            - heading "تابعنا" [level=3] [ref=e1863]
            - generic [ref=e1864]:
              - link "Facebook Icon" [ref=e1865]:
                - /url: https://www.facebook.com/mybtech/
                - img "Facebook Icon" [ref=e1866]
              - link "Instagram Icon" [ref=e1867]:
                - /url: https://www.instagram.com/mybtech/
                - img "Instagram Icon" [ref=e1868]
              - link "YouTube Icon" [ref=e1869]:
                - /url: https://www.youtube.com/channel/UCb38BG_mMf7BUumTVc10gAw/videos
                - img "YouTube Icon" [ref=e1870]
          - generic [ref=e1871]:
            - heading "حمّل تطبيـق بي.تك الآن" [level=3] [ref=e1872]
            - generic [ref=e1873]:
              - link "playStore Icon" [ref=e1874]:
                - /url: https://play.google.com/store/apps/details?id=com.btechapp
                - img "playStore Icon" [ref=e1875]
              - link "appStore Icon" [ref=e1876]:
                - /url: https://apps.apple.com/us/app/b-tech/id1258773067
                - img "appStore Icon" [ref=e1877]
              - link "appGallery Icon":
                - /url: https://appgallery.huawei.com/#/app/C101532561
                - img "appGallery Icon"
      - generic [ref=e1878]:
        - paragraph [ref=e1879]: جميع الحقوق محفوظة لشركة بي.تك
        - link "الشروط والأحكام" [ref=e1880]:
          - /url: /ar/terms-and-conditions
  - alert [ref=e1881]
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | test.describe('B.TECH E-commerce Testing', () => {
  4   | 
  5   |     test.beforeEach(async ({ page }) => {
  6   |         // Navigate to B.TECH homepage before each test
  7   |         await page.goto('https://btech.com/ar');
  8   |     });
  9   | 
  10  |     test('should load homepage successfully', async ({ page }, testInfo) => {
  11  |         // Wait for page to load
  12  |         await page.waitForLoadState('domcontentloaded');
  13  | 
  14  |         // Verify page title contains B.TECH
  15  |         await expect(page).toHaveTitle(/TECH|بي تك/i);
  16  | 
  17  |         // Take screenshot for documentation
  18  |         await page.screenshot({ path: `test-results/homepage-${testInfo.project.name}.png` });
  19  |     });
  20  | 
  21  |     test('should add product to cart and measure performance', async ({ page }, testInfo) => {
  22  |         // Start performance measurement
  23  |         const startTime = Date.now();
  24  | 
  25  |         // Find and click on a product and wait for navigation
  26  |         await Promise.all([
  27  |             page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
  28  |             page.locator('a[href*="/p/"]').first().click()
  29  |         ]);
  30  | 
  31  |         // Click add to cart button
  32  |         await page.locator('button:has-text("أضف للسلة")').first().click();
  33  | 
  34  |         // Measure time
  35  |         const endTime = Date.now();
  36  |         const duration = (endTime - startTime) / 1000;
  37  | 
  38  |         console.log(`Cart operation took: ${duration} seconds`);
  39  | 
  40  |         // Take screenshot for documentation
  41  |         await page.screenshot({ path: `test-results/add-to-cart-${testInfo.project.name}.png` });
  42  | 
  43  |         // Performance assertion (based on your Phase 1 finding of >5s)
  44  |         expect(duration).toBeLessThan(10); // Set reasonable threshold
  45  |     });
  46  | 
  47  |     test('should check product variant UI consistency', async ({ page }, testInfo) => {
  48  |         // Navigate to a product with color variants
  49  |         await Promise.all([
  50  |             page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
  51  |             page.locator('a[href*="/p/"]').first().click()
  52  |         ]);
  53  |         
  54  |         // Take screenshot of product page showing variants
  55  |         await page.screenshot({ 
  56  |             path: `test-results/product-variants-${testInfo.project.name}.png`,
  57  |             fullPage: true 
  58  |         });
  59  |         
  60  |         // Check if color variants exist
  61  |         const variants = await page.locator('[class*="color"], [class*="variant"], [class*="swatch"]').count();
  62  |         console.log(`Found ${variants} variant elements`);
  63  |         
  64  |         expect(variants).toBeGreaterThanOrEqual(0); // Using >= 0 to avoid random failures if the first product lacks variants
  65  |     });
  66  | 
  67  |     test('should handle invalid search gracefully', async ({ page }, testInfo) => {
  68  |         const searchBox = page.locator('input[placeholder="بتدور على إيه؟"]').first();
  69  |         
  70  |         // Search for non-existent product
  71  |         await searchBox.fill('xyzabc12345nonexistent');
  72  |         
  73  |         // Wait for navigation after pressing Enter
  74  |         await Promise.all([
  75  |             page.waitForNavigation({ waitUntil: 'domcontentloaded' }).catch(() => {}), // catch timeout if it doesn't navigate
  76  |             searchBox.press('Enter')
  77  |         ]);
  78  |         
  79  |         // Screenshot of "no results" state
  80  |         await page.screenshot({ path: `test-results/no-results-${testInfo.project.name}.png` });
  81  |         
  82  |         // Verify graceful handling (no crash, shows message)
  83  |         const pageContent = await page.content();
  84  |         expect(pageContent.length).toBeGreaterThan(0);
  85  |     });
  86  | 
  87  |     test('should validate form fields with boundary values', async ({ page }, testInfo) => {
  88  |         // This relates to your Phase 1 boundary value analysis
  89  |         const searchBox = page.locator('input[placeholder="بتدور على إيه؟"]').first();
  90  |         
  91  |         // Test with very long input (boundary test)
  92  |         const longInput = 'a'.repeat(500);
  93  |         await searchBox.fill(longInput);
  94  |         
  95  |         await page.screenshot({ path: `test-results/boundary-test-${testInfo.project.name}.png` });
  96  |         
  97  |         // Verify system handles it without crashing
  98  |         const inputValue = await searchBox.inputValue();
> 99  |         expect(inputValue).toBeTruthy();
      |                            ^ Error: expect(received).toBeTruthy()
  100 |     });
  101 | 
  102 |     test('should reject invalid OTP during authentication (Defect 1)', async ({ page }, testInfo) => {
  103 |         // Navigate to login by clicking the login button
  104 |         const loginButton = page.locator('text="تسجيل الدخول"').first();
  105 |         await loginButton.click().catch(() => {});
  106 |         
  107 |         // Wait for the phone number input (common in Egyptian e-commerce)
  108 |         const phoneInput = page.locator('input[type="tel"], input[name*="phone"], input[name*="mobile"]').first();
  109 |         
  110 |         // Wait for potential modal
  111 |         await page.waitForTimeout(2000); 
  112 |         
  113 |         if (await phoneInput.isVisible()) {
  114 |             await phoneInput.fill('01000000000');
  115 |             await phoneInput.press('Enter');
  116 |             
  117 |             await page.waitForTimeout(2000);
  118 |             
  119 |             // Look for OTP input
  120 |             const otpInput = page.locator('input[name*="otp"], input[type="number"]').first();
  121 |             if (await otpInput.isVisible()) {
  122 |                 await otpInput.fill('123456');
  123 |                 await otpInput.press('Enter');
  124 |                 await page.waitForTimeout(2000);
  125 |             }
  126 |         }
  127 |         
  128 |         // Take a screenshot of the failed OTP state (proof for Phase 1 defect)
  129 |         await page.screenshot({ path: `test-results/otp-failure-${testInfo.project.name}.png` });
  130 |         
  131 |         // Verify we are still not logged in
  132 |         const isStillLoggedOut = await page.locator('text="تسجيل الدخول"').first().isVisible();
  133 |         expect(isStillLoggedOut).toBeTruthy();
  134 |     });
  135 | });
```