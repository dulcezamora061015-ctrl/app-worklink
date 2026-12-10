(() => {
  const STORAGE_KEY = "worklink_web_state_v1";
  const ADMIN_EMAIL = "dulce.zamora.061015@gmail.com";
  const WORKLINK_LOGO_PRIMARY_SRC = "assets/aistudio/imagotipo_edb50294.jpeg";
  const WORKLINK_LOGO_ALT_SRC = "public/assets/aistudio/imagotipo_edb50294.jpeg";
  const WORKLINK_LOGO_FALLBACK_DATA_URL =
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCAD4APADASIAAhEBAxEB/8QAHQABAAICAwEBAAAAAAAAAAAAAAEIBgcEBQkCA//EAFYQAAEDAwIEAwQECAkIBQ0AAAECAwQABQYHEQgSIUExUWETInGBFDKRsRUzQlJicoKhFiMkU2OSorPBCSU3Q3WDstEXNFS08Cc1VWRlc5OUo6TC0vH/xAAbAQEAAgMBAQAAAAAAAAAAAAAAAwQCBQYBB//EADgRAAEDAgMFBQcEAQUBAAAAAAEAAgMEEQUhMRITQVFhBhQiMpFxgaGxwdHwIzNC4VIVQ1OCwvH/2gAMAwEAAhEDEQA/AL/UpSiJSlKIlKb03FESlKbiiJSlNxREpSo3FEU0puKURKU3pREpSlESlNxTeiJSm4puKIlKb03FESlNxSiJSlKIlKUoiUpSiL5PiaVPc1FEQU70p2oiUpSiJSuqyLJ8dxGwP3zJ7zDtVvZHvyZbobSPQb+J6dANyaqPqdx1w4637ZpVYhNUN0/hi7JKG/i2wCFK+Kyn4VNDTyTGzAoZZ2RDxlXJekMRY65Eh5tllscy3HFBKUjzJPQVqPL+KLRHDnHGJeZx7nLQdjGs6DMVv5cyPcHzUKoQ5N1+4h7ytCVZHlSefq2yPZwWNz5DlZR8+tbbwzgPza4ttv5rlVssLR6mLBQZjw9CfdQPkVVd7nFF+8/PkFT73LJ+yz3lZnkPH3am1raxPT2bJG/uP3SYlgfHkbCz++tfXLjh1anLP0C14xam+3LGceV9q3Nv3Vv3HOCbRizBtd2avWQPJ6qM2aWkKP6jQT0+ZrZdp0I0bsiQLfprjadvBT0JLyvtc5jTfUjPKwlYOgrJBm8BUePFzrjIJIy23sjyat0cfeDXNh8V+toI58sgvei7fH/wSKvyzhOGR0crGJ2NoDwDcBpI/cmj2EYY+gpkYlYnUnsuA0f/AMaxNXD/AMYVZ+GVZzE5Hr91TKz8XuqrCgZsXH7ijvzxVtE/NC/8K2HYeMhl0pRkeEOt9fedt0sL/sLA/wCKt03LRDSS6hX0vT+xgnxVHj+wP2t7GsFvXCZptOStdmkXeyun6oaf9u2P2XAT/aFYGWndq2ypvo8YhzimDuh/sfVZVjPEBpbkykMtZEm2yFnYMXRBjnfy5j7h/rVspl9mQwl9h1DrSxulxCgpKh5gjxqnOScKmc2hK3cfuEC/MDwbH8meI/VVuk/1qwu13vUnSy8iIzIu9gfB3VDkoIac/wB2r3FD1H21GYGO8hVU9o6yiNsQgIHMfhB9Vf8A6U8R2qvGC8TkOYW4OdW4QnD7v4QhJKmj6rb6qT8Rv8q33bbpbrxbGrhapseZEdG6HmFhaVfMVXcwt1XR0GK0te3ap336cR7ly6UqdqxWxUUpTxoiVIqKkURTSlKIlKUoijuaipPjUURKfClCQB1oibeNV6104rMU0sXIx3Hks5BlaPdVGQv+Twj/AE6x+V/Rp6+ZTWrOJbi3caemaf6UXIJKOZm45CwrwPUKajK9PAu/JP51YTw/8JN31ASxmOo/0u1Y66Q8xC3KJVxBO/MSerbZ8eb6yu2wPNWxhpWsbvajIcBzVCWpc926gzPPktdxoOuHFBqAp7eZfXWl7KfePsYFtSew/Ib+A3WfWrZ6W8FOBYohm5Z69/C26jZRYWktwWj5Bvxc+Kzt+iKsXj2OWHE8djWHG7TFtltjJ5WosVsIQn19Se5PU9zXaVhNXPeNmPwtWUNE1h2n+IrjwYEG2W9qDboceJFaTytsR2w22geQSkAAVyBSlUVdTv1pSlEQVNRSiJSlKIlcC8WOz3+2rt97tsW4RV+LUlsLT8Rv4H1Fc+lFi5ocNlwuFXfN+GaIsO3DAphjr+t+DJiyWz6IcPVPwVuPUVqGzZDnWlGVOR2fpNskoUDIt8pJLTw/ST4EHspPyNXmrHMwwbHM4spt9/gJd5d/YyEe66wfNCu3w8D3FTNlOjs1yWI9lWOd3jD3buQctD9vdl0WO6bav2DUCOmGdrdekp3cgOK359vFTSvyh6eI7jvWxapRqBpnk2mN7bmoedet/tQqJdY+6ChW/QL2+ov9x7eVbo0c1tRkpZxfLHkNXjbljyzslMz0PYOfuV269KPjy2m6JhHaKTe9xxIbEo0PA/38Ct30oOo6UqFdelSKipFEU0pSiJSlKIo71FT3NRRFO/Q1Svi54k3Yjs3SbArgW3QC1e7mwvYt+cZtQ8Dt9dQ8B7vjzbbb4pNcBpLpn+D7JISMpvSVMwQDuYyB0XII/R32T5qI7A1WPhL0E/6ScrXqHmMdcjHLbI3ZZkbq/CUoHmPNv9ZtB6q/OUQOyq2FJC1jTPLoNOpVCplc524j1OvRZpwr8LTUxmFqbqZbQpg8r9oskhHRY8UyH0nt4FCD6KPYVeAAAdKJAA2FKqzzumdtOVqGFsTdlqUpTtUKlSnaunyTK8bw+xuXnKb5BtEFvxfmPBtJPkN/E+g3NaByHjh0etMlcezxr/fik7e2iRUstK+BdUkn7KljhfJ5BdRvmZH5jZWWFKqza+O/S+VJDd0xvKLegnb2vsmX0j1IS5v9gNb1wPVXT7UuAqThWUQroWxzOx0KKH2v12lbKT8dtq9kp5I83NssY6iOTJrrrMaUpUKmSnY1+MmVGhRHJUyQ1HYbHMt11YQlI8yT0Fa0vHEFpvaX1MM3CVc1p6EwGCtH9ZRAPy3r0NJ0VSqrqelF55A32lbRp2Nait/Ehp1MfDUn8KwNztzyI3MkfEoKvurZlkyCyZHbRcLFdItwjHp7SO4FAHyI8QfQ16WkarGlxKlqzaCQOPQ5+i7GpqKVirq4txtsG7Wp+23KK1KiSEFt1l1PMlYPYiqg6s6TzdPbsLnai89Yn3B7F/c88Ze+4bWfl7qu/wAfG5FcO62mBerNJtV0jIkxJLZbdaWOikn7vMHsazY/ZK0mN4JFicOycnjynl/S1Lofq0csgjGMhkA3yM3u08s7GY2O/wCuO/mOvnW5qpHneIXrSjUdv6HKeS2hf0q2Tx0Kkg+B/ST4KHffyNWs0zzuJqBgzF3bCG5jZ9jMjg/inQOu36J8R6H0rKRn8hotb2bxaWQuw+sylZ8R9x8RnzWYVIqKkVEutU0pSiJSlKIo864twnw7TaJVzuEhEeJFZU++8s7JbQkFSlH0ABNcqqycbeoisX0RZw+C/wAk7JXiw5ynqIreynf6xLaPgpVSQxmR4YOKjlkEbC88FUq+3DJOJ/iuS3BLjYu0oRoaVjcQYLe55iP0Ucyz5qUfOvTbEsXs2FYVbcVsEURrdbmEx2Gx47DxUT3UTuonuSTVVOBLTdMLFrvqjcY4+kXFZt1uUodUsNkF1Y/WcAT/ALv1q4narddKC4RN0aqtDEQ0yO1clKmoqgryVq3XXW2yaK4B+FZbSZ14mczVstvPyl9wDqpR8Utp3BUfUAdTW0u1eUPENqPJ1M18vd49uV22G8q3W1vfdKGGlFPMP11cyz+sPKrlDTb+Sx0CqVlRuWXGpWK55qHl+pWVOZBmN4euEok+yQTytR0/mNN+CE/Dqe5J61jG9dljuPXjK8rt+NWCGuZc7g+mPHYSduZR8z2AG5JPQAE9q9ANN+CbTXH7Iy9nqHcqu6kgvAvLZiNq/NbQggqA/OUTv5DwreTVMVMAD6BaaGnkqCSPUrzu37EVzrNebvj18jXqw3KVbrhFWFsyorhQ42fQjt6eB716K51wY6Q5HYHm8XtruK3QJJZlQ3luNc3YONLJCk/DY+RqgOeYFlGm2bysVyy3qizmPeSpPVuQ2T7rjavykHbx7eB2I2rynq46i4HoUmpZIMz6q/PDZxOwtUYbWI5g6xCzFlHuKACG7mkDqtseCXAOqkfNPTcDfGT5RZsQxt++XyWliK0Nht1U4rshA7qPl/hXnBobo6J7DGrGezJdlxG3vJch/R1luVdn0HdLccjYhII6uDyIB8VDZmoGoN61AyJU+4qLMVolMSElW6GE/wCKj3V3+Faipp4xKRGclVxPtIMOp7OzlOg6cz+Zr99RdTr/AKhXla5bq41rQr+TW5CvcQOyl/nr9T4dtqwnmNfrHjPypbcWIw4++6oIbaaSVKWo9AAB4mrKYFw3WtFqauGdrfkTHAFfg9h3kbZ9FqT1Urz2IA9fGsC5rAvnlJQV2OTue3M8SdB+cAFWbxruMaye+YlfG7vYLg5EkIPvBPVDo/NWnwUn0P7qs5k/DfhVytjn8G/b2WcBu2r2qnmlHyWlRJ29QQfjVWrxaLhj9/l2W6sFiZEcLTqD12I7g9wRsQe4Io14fovcRweswd7ZH5cnA8fgQVdXTHUa36iYr9OaQmPcI5DcyIFb+zX2UnzQrYkH4jtWbVSPRzLHMT1atr5dKYc1wQpSSehQs7JJ/VVyn7au4KrSM2Svp3ZnFziVJtSeduR68j7/AJpTv40pUa6JYbqbgsbPsCk2lSUInN/x0J9Q/FugdOvkr6p9D6VWHSHMZWnuqQjXPnjwpbn0G4NOdPZKCtkrI80K8fQmroVVTiPwxNnzJjKobPLEuwKH+UdEvpHU/tJ2PxSamiN7tK4vtVRvgczFafzsIv1H5l7CrVg7pB6VIrW+iOYKy7SiGqS9zzrefoUkk9VFIHIo/FBT8962QKiIsbLq6OpZVQsnZo4XU0pSvFZSlKURQem9eZ3F9lMrNeKmZY4BU+3Z22bPFbT+U8r3l9PMuOBP7Ir0slSGocJ6W+sIaZQXFqPZKQST9gry80Siu6ncbNluM1Ptvpd6evcjm6gpQVv9fmECtjhwDS+U/wAQtfXm4bGOJXpHp7iUXBdLbDiENKQ3bILUYlP5awn31fEqKj86yTtQeFK15Nzcq+BYWCUpSvF6upymU5Bwe8zGSQ4xBfdSR2KW1EfdXjIhSlNpUTuSASfM17KZt/o2yH/Zkn+6XXjS1+JR+qPurdYRo/3LT4p/FWf4FbVEn8RlxnyWwt232R11gn8hS3W2yfjylQ+Zr0Urz44Cf9PGRf7AV/3hqvQfpVTEj+ufcrWHD9FBWqtdcc0pvOFxZuqFsRNagSA9CQ2oofdcHUtII6lKwNlJ8Nup22BrMs3zW0YHibt8u6lKSD7Nlhv677h32Qn7CSewBNUtzXNr3nmSuXi9PeG6WIyCfZx0b/VSPvPiTVaFpvtDJaXtH2gjw6PdN8Uh0HLqfoOK+MwzG5ZjeESJLbUSDGQGYNtjDlYhtDoEISOngBue/wANhXSQoku4XBmBBjOyZT6w20y0nmUtR8ABX3brfOul0Ytttiuypb6w20y0N1LUew/8dKsE21g/DHpqvN85fbmZJKQW40VkguOL239gwD2/PcPQD02BsaeFuq+dYZhlRjNQ6SR3h1c4/mvILNNINHImEREXu9obk5C6j6w95EMHxQg91eavkOnjtoeHSvJLUfW3UPU3Kn7ve8gmxoxWTGtkKQtqPFT2SlII3PmpW5J+yrNcEmruYX/Jrtpzkd1lXeExA+nwn5a1Oux+VxKFN856lBCwQD4EHbxrOegkYwyOK+p4YaamaKWnbZvz6n2q6fnVSOJiIzH1fjvtICVyLa0twj8oha0g/YAPlVtxVUOJ7/Svbh/7LR/euVTh8y1vbQA4aT1C0vHcW1KacQSFJcSoHyIO9eijKiphCz4qSCfsrzpR+NR+sPvr0Vjj+SN/qJ+6s5+C0vYD/f8A+v8A6X6VNRSq6+jJWEau4yMq0ivEBtsLkstfS43n7Rv3gB8RzJ+dZvUEBSCFDcHxB7ivQbG6gqYG1EL4X6OBHqqn8NGRm3akSrCtZ9hdYxUhJ/nW/eH2pK/sq2Sao6nm0/4hwlO6UWu9beW7Rc+7kVV4k+HTwqWYZ3XK9jJ3d2kpX6xuI9f7uppSlQrsUpSlEWBa23lVg4dc2uyFcq2bNJCFeSlNlCf3qFUr4ELMiXr9dro4ncW2yLCD5KcdQn7kqq1HFlKMXhCzEpOxdaYZ/rSGwf3Voj/J+wUquGe3Ip95KILAPxLyj9wrZQeGkkPNa+bxVLGq79RTtStatglKU7URdHmo302yAeP+bJI/+kuvGhsfxCP1R91e1Vwht3G0yoDp9yQ0tlR9FJKT99eM17s8rHsnuOPz0KblW6U5DdSodQptZQf+GtzhBHjHsWoxQHwlWa4CP9PORf7AV/3hqvQivLjhZ1It2mnELCn3uQmNabpHXa5chZ2SxzqSpDij2SFoSCewUT2r1FQtLjYW2oKSRuCDuCPOq2JtImueKsYa4GK3JaZ4kMVvN/we33Gzx3ZQtj63H47KSpZQtO3OAOp5duu3YnyqrVqs12vl2btdngPzZbiuRLLKdzv6+Q8yegr0N6VqvWbWbDtE8ScuU9DEi9S0n6DamSlLspX5yiOqWwfFZ+A3PSq0LnHwNFyuexrsrFXVPe3SbIyvlfTly+KwN+Rg3C5porKcsdauWVzUFuNEZUPaPL23LTO/1Wx053D/AMkmhmo+pGVap51IynLJvtpC/cYjt7hmI1vuGmk9kj7Sep3NcfPs+yjUrN5WVZZcFSpr/upQncNR2wTytNJ/JQPLv4nckmuHiWJ5DnGXw8Xxa2O3C5zF8rTLfYd1qPglAHUqPQCt9TUrYBtv83yUzQyONtPTtswaDn1PVcew2G85RkkPH8etr9xucxwNR4rCd1LV/gAOpJ6Abk16X8N/D9D0XxZ+ZcpDc7KLm2gTpDf4thA6hhrzSD1Kj9Y+QAFYjoBiulOjWSHEF3Ni55vKaCJ175B7AOb9YjKz9UD+0R1O+yRZ4dRuK1ldWGTwN8vzW0w2OF13tcHEGxtwPL2p0qp/E8NtV7dt/wCi0f3rlWwJSlJUTsAO9Up1uyuJlurcuVbnkvQobSYTLqeoc5SSpQ8xzKOx8hVOAeK60vbaZjMP3ZObiLe5a8R+OR+sPvr0Vj/9Vb/UT91efNgtr16yq22iOkqdlymmUgfpLA+7c16EoSEoCQOgG1ZT8Fq+wDDszu4eH6r6qKUquvoiU2pSiKm/ETbTB1umvoTyiZEZkDburlKCftRVssUnfhPBrPcirmMmCy6T6lAJ/fVb+KNhKdQLJJ2/GW9SD68rp/8A2reOj0hUnQ3GXVHciChH9UlP+FTPzYCuKwMbrGayEaHP43+qzelKVCu1SlKURaK4wQTwhZPt2chk/wDzTdal/wAn3t+BM+8/pMH/AIHa3fxSwTcOEjNmUp5lNw0SB/u3kLP7kmq8/wCT/uaW8hzqzFXvOx4cpI8wlbqD/wAaa2MWdG/2/Za+TKraen3V5fnUUp3rXLYJSlKIm1UI41dFZdoy1erlgiKctdxKG7ultP8A1aQBypeIHglYABPZQ6/Wq/ArjT7fCulrkW25RWZcOQ2Wno76AtDqFDYpUD0II7VPTTmB+2FDPCJmFpXivW49OuJ/V3Tazs2W1XmPc7UwAlmDd2S+llP5qFghaU+m5A7Ct0aw8D9xZnyb5o/JakRVkrNgmu8jjXoy6ropPklZBH5xqrl/011DxaYqNkOD3+3uJ7uwXCg/BaQUkeoNdA2WCpbY2PtWhdFNTuuLhblvnG1rVdoS48BdgspUNvbQYRW4PgXVqAPyrQV7vt5yS+P3rILrLudwkHd2VLdLji/iT28h4DtX6w8Xyi5Phi3Y1eZbqjsER4LqyfkE1unTrg+1bzWY09fbcMRtRIK5N0H8eR35GAeYn9blFe/oU4uLBefrzmxuVqPBsGybUbNIuK4lblTbhIO/X3W2UA+844r8lA36n5DckCrn3HAHuHDTFixYrBccuF6b5bvl/KA44r/szXdlHcdz49VbkWA0n0cwvR/FTaMWhEyHdjMuUjZUiWod1qA6AdkjYD47k5ldrRbr7Z5Fqu0NqXCkI5HWHRulQ/5+R8RWoqq4yusPKrM+Evkpnxxv2Xka8v8A76rzyCjvvvsR13FbQxvX7UPHoCITkqLdmGxyo/CDZU4B5c6SCfnvWRZ1w4X22ynZ2FOfhSCTuITqwmQ0PIE7BwfYfjWobhjWSWl9TFzsFziOJ8UuxVp/ftsajBa9fLH02J4PKbBzDzGh+hWYZZrdnuXQHLdImsW+C4OVyPAbLftB5KUSVEem4Fa6HhtXc2rEcqvb4ZtOOXSWs/zcZew+KiAB9tbs0+4bpbkpq55+4hphJChamF8yl+jix0A9E7n1FLtYF7DQ4ljMoJDndToPf9Avx4cdO35V4/h9dI5REjhTdvCx+NcPRTg/RSNwD3JPlVnB0FflFix4cNqJEZbZYaQENtNpCUoSOgAA8BtX7VUc7aN19awfC2YbTCBmZ1J5lR1p0pSsVtEqajttSiKsXFKQcsx1PcRHif8A4ia3DomNtBcaH/qp/vFVo/idmJc1OtkUHf6PbQpXoVOLP3JqwOl8IwNHcaiqGxTbmVEeqk83+NTO8gXFYT48eq3jQAD5fZZbSlKhXapSlKIsezywDKdMMixspCjcrbIiAeq21JH7yK89eCzIFY/xRsWqSr2QvFvkW9SVdP41OzqR8d2lD516VHvXlpqZEk6J8alxuEFktt2y9t3mIgeCmHFB7lHpspaPka2VB42SRcwtfW+BzJeRXqUPCp3A71xbbcIt1s0W6QHQ7ElMofZcT4LQtIUkj4gitL8WF5zvGuH17JMDvsq0yIE1lc12KlPOqOolB2JB2AWpsnbsKoRsL3hnNXXv2Gl3Jbx3BHTam/Txqk3B7rrm+Vas3LDM7ymZeUTIJkwTM5Spt1pQ50pIAOxQonb9Csv4ztY8o0+t2NY3hV+kWi5XBbsuVIjcocDCNkpTuQdgpaien5lTmjeJdzxUAq2GLe8Farxp4eNVG4Mdacrzq7ZJiWcZFKvE1hpu4QXpXLzhvfkdTuANwCWz6cxrg8ZWt+Y4Xmlgw7BsklWZ0RFTp7sMpC186ihpBJB2ACFq277igo373c8U72zdb3grjjr4dabeW9aE4Rr7n2U6DuZLnl/mXdybcXfoLksJ50sICUH3gBuCtK9t/Kt8h1suezC084/J36/ZUEjNhxaeCnjfttDua+vnSg60/wDHhWCzTtQEdjWN6hXSdY9JMovVse9jNhWmVJju8oPI4hlSknY9DsQDVNOEvWjVLM+INuwZXmlwvFudtch1UeUEEBaOQpUNkggjc/bU8dO6RjpBoFBJO1j2sOpV8PjUeHeg+f2VXziFznLcXymzQsevkm3MvRHHXEsBIK1c/KCSQe1RMbtGwVbE8Rjw+ndUSAkC2nU2Vg+1K1NJuGcZBwqRLlYJMh/IZUBlanWdkvODmHtCjb8sp38Pl1rhaARdRY1tu38NRdUQypv6G3dCouhXvc5SFe8E/V8e/h3r3YyJuoW4rtVEULY3We3a2uA6H84hbmqaj7aDqKwW2TcedO1VY1m1Lzqw6xXS12bJJcKHFQz7NhkJCRu2FEncHfck1Zy1PuSrHDkvHmcdYbWogdykE/fWbmWAK1NBi8VbPNTsBBjNjfjmRl6LmVHap36eFcK73KNZrBNu8tYSxEYW+4T5JBJ+6sAto5waC46BU51mmLyPX+6xY3vkPM25oDr1ACT/AGlKq5duiIgWmNAa+pHaQyn4JSE/4VTXSSBIzLiBgTZaS5yyXLrJJG+3KSsb/tqSKukKmlys1cb2QaZjU1x/m7L3XP1U0pSoV2iUpSiKO9Ur489P1ORMf1NhM7+xP4JnlI8EqJWyo/BXtE/tJq6nn1rGs/wy2ag6aXnDbuP5NcoymCvbctK8UOD1SoJUPhU9NLupA9Q1EW9jLVpHgt1IRl2hn8EpsjmumMrEXZR95cVW6mVfAe8j9gedb3zLGoeZ6e3rFLglJj3SE7EWSN+XnSQFfEHY/KvMvSrMb3w7cTSk5A04y3DkLtV8jp32WwVDdaR35SEup8wPWvUmJLjT7ezNhvtvxn20utPNq5kuIUN0qB7ggg/Op62Ldy7bdDmFBRS7yPYdqMivJLTW+ztK+IuxXS4pWy/ZbuI05HgQjnLL4/qldZvxL3+ZqXxf3G02lRkJjSWMfgpB5gVJUEq227F1xdcjjFwn+CXEzPuMdrkh5Awi6NkeHtD7jw+POnm/br54QcRczHijt1xlpW/HsjTl3fWs77uD3Gtz3PtFhX7JrbFzS3vPRasNcHGn6rq9DrtO0k4x7Tb7soNLYurlguI32Ts4ssE/AL5FfAV02uuSytRuJ/Jp8DeSXrl+DYCE9eZLRDDYHxKd/wBqs74zsOXivEu7fojZajX+K3cELR02fR/FubHz3ShX7VdNwmYWrNeKCzvyWi9EsoXeJBV195vYNb/F1SD+yaBzdnvXRC1213fqsv1w1kyDBrfb9AdOLo/arbjUJm3XKdBUUPzJIQC4lKx1SkKUd+XYqUVddh1wubw78QVkw5eoEix3FpDTX0tz2Vx3nMo25i4psK5wQOpG5UO46VxdaYFy0+4yr9cbpCU+Gr8m9sod+rJZW6H09e4PVO/Yg+VXMu/GHoo3po/e4N7dmXFyOotWMxXEyC6UnZte45UjfxVzEbdRvUDnPiYzctvfVTNayRz9661tFrbhL4jMkye7vaZZzcnbnLMVx+03R47vK9mnmUy4r8s8u6kqPX3SCT0qp9g1J1KtGai5Y/ld+XdnVuMtbSXX1LU6FI2CCSFKPN06HrsR1ArYPCPj1yvvFDa7pEYV9Gs7Em4S3EJ91tJZW2lPpupwADyB8q6jhkYae4v8NbebS4lM55YChvspLLpB+RANS7Ecb5CBwBt6qPbfI2ME8bfJbb0i061nxq06l5LqHar7Dt83C7ggvXSX7RTrxQFJ3QVlXMAFncgbfOtQ8N2oNi0v1cfzK/qWY0SyyktsN/XkuqCAhpPkVEeJ6Abk+Fek2q4A0DzU7bf5hm/3C68nsIwfJtQsmRjeJW4z7iqM5JDIWEbobRzK6nv4ADuSBUNLIJ2SGTIZKWpjMDmBmZW28Ye1i4n9fJK42QXG3NOqDsx6NIdbi2uKDslKUpUATt0SPFatye5G/tfMfi4tKw7HYMiZIj2+0GOh6a8XnnAlzbmWs9VKPjWm+E7XSPpVmUrCMuQiLYLvJHPKdQELgShsgFw+PsztyqB+oRv0HNW+eKEhWZ2B0dUKgObKHUH+M/8A5UFVtNlDLWaNFou0NjhMrr3JLb+oWV3SXKhcDER+JJeju/g+Mn2jKyhQBeSDsR16itdYJe70dANSXjeJ6nWkRC2syFlTfMspVykncbjodqyaVllgu/Bs9YLfPS7crbCiiXG5VBTf8oSN+o2I37jesLwQAcPep3/u4f8AeGqjRkb81p6up26mHduuNwdDxDX/AFC6TD2dSsvXMxrF7nc323UpflNqmKQgBJIBUtR6Dc+A8fI7VzcZyvM9KdSRb7g/MZRHkJbuFtedK0OIO25HUjfY8yVCth8K3/nbKD/Qxv8AicrCuIAf+X257np7CN/divb3cWrXd2dT4bDibJHbzatrkBc/b4rja9K5teL4pOxCm2NvXdhO1dpqHqhd8ynWvE8RemJgR0NMIEQqS5Nf5QncbdeUHoB8Se23Ua6EDW+7b9mIx/8At0V11peyTSXUe2XWbbkJkoaRIDLmykvMOJ68qux23G48CPt9AyCr1FRKyrqYwS2Nz/GRwG0fzrZWo0kwK4YTirhvd0kzbtN5XJQcfU42zsDshG57bndXc+gFYxxIZWm0act47HdAlXdzlWB4hhB5ln5nlT8zWzrDlNlyHD2cltsxCre60XC4ogey2HvBfkU7Hf4VUHL7zctYNbAzagtSJLyYVvQf9Wykn3z5flLNQxgucSV2+O1UdDhrKSkzMg2W8bg6n3/MrbPDDiqomO3PL5Ley5y/osYn+aQd1EfFfT9it/iusx+ywscxeDYrcjljQ2Uso8yAPE+pO5Pqa7MVG520broMIoBQUjKccBn7dT8VNKUrFbFKUpRFHc1FT3NRRFTrjW0TcutrTq9jcQqlwWks3llpPV1gdEP7dyjwV+iQfya4fBhrwh2I1o7lcwJeaBNikuq/GI8VRST3T1UjzG6ew3ua+wzKjORpLKHWXElC23AFJWkjYgg+II6bV5o8SWhVz0V1BbyXFhIbxebIDtvlMqIVbnweYMlQ6ggjdtXcDbxSd9pSvbPH3eTXgVrahjoH79mnFXb1t0ExnXC3Wlq93KfbJFrcWpiVBCCopWAFIUFggglKT6EV+eiPD9jGiDV3XZbpcLpKuimw7JnBAKEN78qEhAGw3USfPp5VinDJxGQtV8dRjOTSGo+ZQWv4xJ2Sm4tp/wBc2Pzvz0Dw8R0PSw1U5HSxgwuOXJW4xFIRM0ZrVetug+Na32m1Rr5cp9tkWx5bjEqEEFXKsALQoLBBB5Un0IrjaI8PeL6Ifhd+zXO4XSZc/ZodkzUoBQ2jchCQgDYbqJPn08q2986j4Vhvn7G7vks9yzb27ZrXGreh2CayWhiNlUN5qbFBEW5w1BuQxv4pBIIUgnqUqBHcbHrVfWv8n9ZBcOd/U65ric25aRbW0ubeXMVkb+vL8quTSso6qWMbLXZLCSmikN3NzWD6a6S4TpTiDmP4hbVMIfPNKlvK55EpWxHM4vbrsPADYDc7AVqvTrg9w7TrVi3Z1Aym+zX7e446xFkJaCCVoUj3ilIJ2Cj5b1Yyg6ViJ5BfPXVZGFhtlpoutyCyRskxG6Y7MW43GuMN2G6togLShxBQSnfvselaU0f4UcV0g1DGYW3J71c5SYjkRDMpLSUAL5d1HkSCTsn99b9pWLZXNaWg5FZOia4hxGYVd9TuD3ANSNQpWXi73OxSpoCpbMBDRaed7ukKSdlKG2+3Qkb+JO+YL0FsMrSSxYRdb/eLg7ZG1NRLvIUgyAgn6ihtylAHKkDsEjrW2aisjPIQGk5BQTUUEzXMkYCHarTVm4d7FasevlrVkFyf/CzDbCnvZoSWQhwODYbHfqB49q7GyaFWCy4HkGLt3i4vNXtLaXn1BAU37M7p5QBt4+O9bUpWO8dzVOPAqCO2zEMgRx0N7j4lYBptpRatNnri9Auk2cucG0rMgJAQEb7ABI/SNdVm2hVizfN3Mlm3m4xXnUNocZZSgpPINum43G4ralK82ze6ldhFG6AUpjGwDcDr+FakzTQHH8zzCRkMq93KI7IbbQ4yyEKT7iQgEEjcbgCsjznS7H86xmFaZ7r8ZyCEiNMZ5S6hIGxSdxsQQBuPMA1nFaw1e1XiYFZTAty237/JR/ENHqI6T09qseXkO59Aa9Bc4gBVaukw6jhmmmYA13m6/wB30txWktQDB0ttNx05xXI7hONy5HLkl7lCI4G+yE8o+usbc36IA71sPh005XarSvObwwUy5zfJBbWOrbB8V+hXsNv0QPOtb6P6azdRstcyPIfavWZh8uSHXiSZr2+5Rv3G/VR+Xfpb9CENthttISlI2CUjYAeQqSR1hsrnezmG97m/1GRuzG3KNvIc8/y+fJfVSKipFQLvVNKUoiUpSiKPOoFT3qO1ESupyfGLHmOJTsZyS3Mz7ZOaLT8d0dFDsQfEEHYgjqCARXbVPavQbZheEXyK8utZtFcz4etRY17ss6aqzGSHbRfo55XGVjchtwj6roHyWN9u4Ft+HPiitGqMOPiuXOx7ZmLaeVI6IZuYH5bX5q+5b+adx0G+shx2yZVjUzHsitke422Y2W34z6eZK0/4EeII6g9RXnXr3wwZLpJcXsrxFUy6Yohz2qZLZJk2w77gO8vUpB22dH7Wx6naRysq27uXJ3ArWvifSu24s28QvSfxFKo7oTxnuwm42LawvOPsjlbYyNCeZaR4ASUjqof0iev5wP1quvbLpbbzaWLpaZ8adCkIDjMmM4HG3EnulQ6EVQmp3wmzwrsM7JhdpXLp50qRUKmUfOlKmiKO1KUoimopQURKUpREp2rjXC4wLVbnbhcpjMSK0OZx59YQlI9SarnqTxEOSkPWbAVLYaO6XLsscq1D+iSfq/rHr5AeNZMYXaLV4ni9Nh0e3O7PgOJ9g/As/wBVtZrZg8Vy0WhTU6/rTsGt90Rd/wApz18keJ77CtDaf6fZHq3mT93u0qT+D/bc8+5udVOK/m0b9Crbp5JHyFdlpjotes6lov2RGRCsi1+0LqyQ/NO/Xk36gHus/Lfxq2NqtNusdoYtVphtRIcdHI0y0NkpH/P18TUpcIxZuq5emoqrH5RVVw2YR5Wc+p+/HhkotFot1iska0WmI3FhxkBtppvwSB957k9zXNqd6ioF3TWhgDWiwCCpHjUVI8aLJTSlKIlKUoijzqKnuaiiIBSgqe1EUV8uNoeaU06hK0LBSpKhuCD4gjuK+qnpRFUjW3gutOQuycl0pVGstzUS47ZnDyxHz4n2R/1Kj5dUfq+NVfxnO9ZuHTMnbQ2Z9kdSvnkWS5tFcaQPzggnYg/zjZHxr1WrHcwwTD8+sKrPmOPQrvE8UpkI3U2fzkLHvIPqkg1fhri0bEo2mqhNQgnbiOy5aE0141tP8maZg51GdxO5HZJfWS9DWfMOAcyP2hsPOrH2i9Wi/WxFxsl0h3KG4N0SIjyXUK+Ckkiqeag8CiC47P0xyf2Y6qFrvO6gPRD6Rv8A1kn41oWdp7rpo1c1TfwRktgKD1uFpcWthXqXGSUn9qpDTU82cTrHkVXNZUU/7zLjmF6ljrSvOXGeL3WeyJQzMuttvzaOnLcog5/mtspO/wAd62faOOW4hIF707jOHuqFcFI/srQfvqF2HzN4XXrcapT5iR7QrlilVbjcbWMOJ/jsFvTavJEllQ/ftX25xpWApJi4JdXD29rMaR9wNRd0l/xWTsbom6yD4/ZWhp4d6qHO4x8hkAiz4Vbou/gqVKW8R8khP31htz4hNWclWYrV++hBw7Bi0xw2s+gPvL/fXopJOOS11R2roYvLdx6D72V3LzkNjx6CZd9u0O3sjrzyXQjf4b9T8q0xl/E3YIAciYdb3LtI8BLkAtMJPmB9ZX7vjWjrHpJqznEwT5FouADh3M69Oqb3Hn7+6z8hW7cP4YLJbyiTmF1curo6mLF3ZZ+BV9dX9mm7jZ5jda12J4xiPho4d20/yd/f0BWm5Nz1I1gyRMf+WXd1Kt0x2U8keMPMj6qPievxreenXDzaLE41dswW1d7ikhaIoG8Zk+oP4w/Hp6VuC02W02K2It1mt0aDFR9VmO2EJ+PTxPqa5+/So3Sk5NyCu4d2Wihf3isdvZOZ09OPv9FCUBKAlIAAGwApSlRLqkqfAVFTRFFSKetBRFNKUoiUpSiKO9RX1tSiKOm1R2qdhU7CiL57UqdhTYURRSvrao2FEUU2HWvrao2FEWIX/SzTjKeY3/CLFOcUdy65DQHD+2AFfvrALjwmaJTnFLYx2Zbyf+x3B5IHwCioVu/alSNle3ykqCSlhk87Afcq9Hg30o5iW52TN+gmoP3t1yY3CHpQwrdb+RP+i5wA/soFb82pWXeJf8iqxwqjOZiHotUWrhw0etZCk4kiWsflTZLr37irb91Z/Z8WxvH2wix2C224AbfyWMhs/aBvXcU2qNz3O1Knio4If22AewBfOw3qRU7Co2FYqyo702qdhU7CiL5FKnYVO1EXztQV9Uoi+akVOwpREpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpREpSlESlKURKUpREpSlEX//2Q==";

  function renderBrandLogoImg(extraClass = "") {
    const cls = extraClass ? `brand-logo-img ${extraClass}` : "brand-logo-img";
    return `<img src="${WORKLINK_LOGO_PRIMARY_SRC}" alt="Worklink" class="${cls}" data-fallback-step="0" onerror="window.__worklinkLogoFallback && window.__worklinkLogoFallback(this)" />`;
  }

  window.__worklinkLogoFallback = function (img) {
    if (!img) return;
    const step = Number(img.dataset.fallbackStep || "0");
    if (step === 0) {
      img.dataset.fallbackStep = "1";
      img.src = WORKLINK_LOGO_ALT_SRC;
    } else if (step === 1) {
      img.dataset.fallbackStep = "2";
      img.onerror = null;
      img.src = WORKLINK_LOGO_FALLBACK_DATA_URL;
    }
  };

  const LOCALITIES = [
    "Sabinas, Coahuila",
    "Nueva Rosita, Coahuila",
    "Melchor Múzquiz, Coahuila",
    "Palau, Coahuila",
    "Cloete, Coahuila",
    "Agujita, Coahuila",
    "San Juan de Sabinas, Coahuila",
    "Barroterán, Coahuila",
  ];

  const CATEGORIES = [
    {
      id: "profesiones",
      name: "Profesiones y asesorías",
      subtitle: "Legal, fiscal, arquitectura y consultoría",
      icon: "gavel",
      professions: ["Abogados", "Contadores", "Arquitectos", "Psicólogos", "Asesores empresariales", "Consultores"],
    },
    {
      id: "salud",
      name: "Salud",
      subtitle: "Enfermería, cuidado y asistencia",
      icon: "medical_services",
      professions: ["Enfermeros", "Atención y cuidado", "Asistencia personal"],
    },
    {
      id: "construccion",
      name: "Construcción y mantenimiento",
      subtitle: "Hogar, comercio e industria",
      icon: "construction",
      professions: ["Plomeros", "Electricistas", "Carpinteros", "Soldadores", "Pintores", "Técnicos de mantenimiento"],
    },
    {
      id: "educacion",
      name: "Educación",
      subtitle: "Clases, tutorías e idiomas",
      icon: "school",
      professions: ["Maestros particulares", "Tutores", "Profesores de idiomas", "Asesorías académicas"],
    },
    {
      id: "personales",
      name: "Servicios personales",
      subtitle: "Imagen, fotografía y diseño",
      icon: "auto_awesome",
      professions: ["Estilistas", "Maquillistas", "Manicuristas", "Fotógrafos", "Diseñadores"],
    },
  ];

  const PAYMENT_METHODS = [
    "Transferencia bancaria SPEI",
    "Depósito en efectivo · OXXO",
    "Depósito en efectivo · 7-Eleven",
    "Depósito en efectivo · Soriana / Tiendas afiliadas",
  ];

  const MAX_STRIKES = 3;
  const INFRACTION_REASONS = [
    { code: "no_payment", label: "Falta de pago o intento de evadir la pasarela" },
    { code: "tool_damage", label: "Daños a herramientas, equipo o propiedad" },
    { code: "misconduct", label: "Conducta inapropiada o trato irrespetuoso" },
    { code: "false_claim", label: "Declaración falsa o denuncia sin sustento" },
    { code: "incomplete_work", label: "Trabajo incompleto o abandono sin causa" },
    { code: "other", label: "Otro incumplimiento al protocolo" },
  ];

  const SUPPORTED_BANKS = [
    "BBVA México",
    "Banorte",
    "Santander",
    "Citibanamex",
    "HSBC",
    "Scotiabank",
    "Banco Azteca",
    "BanCoppel",
    "Inbursa",
    "Nu México",
    "Mercado Pago W",
    "STP (Sistema de Transferencias y Pagos)",
    "Otro banco mexicano",
  ];

  const BANK_CODES = {
    "002": "Citibanamex",
    "012": "BBVA México",
    "014": "Santander",
    "021": "HSBC",
    "036": "Inbursa",
    "044": "Scotiabank",
    "072": "Banorte",
    "127": "Banco Azteca",
    "137": "BanCoppel",
    "638": "Nu México",
    "646": "STP (Sistema de Transferencias y Pagos)",
    "722": "Mercado Pago W",
  };

  const DEMO_PROS = [
    {
      id: "demo_pro_carlos_elec",
      ownerId: "demo_owner_carlos",
      displayName: "Ing. Carlos Méndez",
      profession: "Electricistas",
      category: "Construcción y mantenimiento",
      locality: "Sabinas, Coahuila",
      description: "Especialista en instalaciones eléctricas residenciales, centros de carga, tierras físicas, preparación para minisplit y revisión de cortocircuitos en toda la Región Carbonífera.",
      experienceYears: 9,
      startingPrice: 380,
      servicesOffered: ["Revisión y diagnóstico eléctrico", "Instalación de centro de carga", "Preparación eléctrica para minisplit", "Cambio de cableado y contactos"],
    },
    {
      id: "demo_pro_sofia_arq",
      ownerId: "demo_owner_sofia",
      displayName: "Arq. Sofía Villarreal",
      profession: "Arquitectos",
      category: "Profesiones y asesorías",
      locality: "Nueva Rosita, Coahuila",
      description: "Diseño arquitectónico, planos ejecutivos, remodelaciones de locales comerciales y supervisión de obra con enfoque moderno y funcional.",
      experienceYears: 7,
      startingPrice: 1200,
      servicesOffered: ["Anteproyecto y vistas 3D", "Planos arquitectónicos y permisos", "Remodelación de fachada o local", "Asesoría técnica en obra"],
    },
    {
      id: "demo_pro_renata_beauty",
      ownerId: "demo_owner_renata",
      displayName: "Estudio Renata Ríos",
      profession: "Maquillistas",
      category: "Servicios personales",
      locality: "Sabinas, Coahuila",
      description: "Maquillaje social, de novia y peinado profesional a domicilio o en estudio. Productos de alta duración adaptados al clima de Coahuila.",
      experienceYears: 6,
      startingPrice: 650,
      servicesOffered: ["Maquillaje social para evento", "Paquete novia o XV años", "Peinado y estilizado profesional", "Servicio a domicilio"],
    },
    {
      id: "demo_pro_laura_enf",
      ownerId: "demo_owner_laura",
      displayName: "Enf. Laura Castillo",
      profession: "Enfermeros",
      category: "Salud",
      locality: "Melchor Múzquiz, Coahuila",
      description: "Atención de enfermería a domicilio: curaciones, toma de signos vitales, aplicación de medicamentos, cuidado postoperatorio y adulto mayor.",
      experienceYears: 8,
      startingPrice: 350,
      servicesOffered: ["Curaciones y retiro de puntos", "Aplicación de inyecciones y suero", "Cuidado integral de adulto mayor", "Monitoreo de presión y glucosa"],
    },
    {
      id: "demo_pro_hector_plomero",
      ownerId: "demo_owner_hector",
      displayName: "Héctor Morales",
      profession: "Plomeros",
      category: "Construcción y mantenimiento",
      locality: "Cloete, Coahuila",
      description: "Detección y reparación de fugas, instalación de tinacos, bombas hidroneumáticas, boilers y mantenimiento general para hogar y comercio.",
      experienceYears: 12,
      startingPrice: 300,
      servicesOffered: ["Reparación urgente de fugas", "Instalación de tinaco y bomba", "Mantenimiento de boiler", "Destape de drenajes"],
    },
    {
      id: "demo_pro_mariana_tutora",
      ownerId: "demo_owner_mariana",
      displayName: "Mtra. Mariana López",
      profession: "Maestros particulares",
      category: "Educación",
      locality: "Nueva Rosita, Coahuila",
      description: "Clases personalizadas de matemáticas, física, inglés conversacional y preparación para exámenes de ingreso a preparatoria y universidad.",
      experienceYears: 5,
      startingPrice: 220,
      servicesOffered: ["Asesoría en matemáticas y física", "Clases de inglés por niveles", "Regularización escolar", "Preparación examen de admisión"],
    },
  ];

  const DEMO_OPPS = [
    {
      id: "demo_opp_1",
      authorId: "demo_client_1",
      authorName: "Comercializadora del Norte",
      projectName: "Renovación eléctrica de local en zona centro",
      description: "Se requiere actualización de cableado, instalación de 8 luminarias LED y balanceo de tablero principal en local comercial de 90 m².",
      requiredProfession: "Electricistas",
      category: "Construcción y mantenimiento",
      locality: "Sabinas, Coahuila",
      budget: "$7,500 MXN",
      estimatedDuration: "3 días",
      status: "open",
    },
    {
      id: "demo_opp_2",
      authorId: "demo_client_2",
      authorName: "Familia Cantú",
      projectName: "Planos y diseño de ampliación residencial",
      description: "Buscamos arquitecto para diseñar ampliación de segunda planta (2 recámaras y terraza) con presupuesto de materiales.",
      requiredProfession: "Arquitectos",
      category: "Profesiones y asesorías",
      locality: "Nueva Rosita, Coahuila",
      budget: "$12,000 MXN",
      estimatedDuration: "2 semanas",
      status: "open",
    },
    {
      id: "demo_opp_3",
      authorId: "demo_client_3",
      authorName: "Café Carbonífera",
      projectName: "Regularización fiscal y contabilidad trimestral",
      description: "Emprendimiento gastronómico busca contador público para ordenar facturación, declaraciones y nómina de 4 colaboradores.",
      requiredProfession: "Contadores",
      category: "Profesiones y asesorías",
      locality: "Melchor Múzquiz, Coahuila",
      budget: "$3,200 MXN / mes",
      estimatedDuration: "Proyecto continuo",
      status: "open",
    },
  ];

  const DEMO_POSTS = [
    {
      id: "demo_post_1",
      authorId: "demo_owner_carlos",
      authorName: "Ing. Carlos Méndez",
      authorProfession: "Electricista Certificado",
      authorLocality: "Sabinas, Coahuila",
      title: "Balanceo de tablero residencial terminado",
      content: "Concluimos la modernización completa de un centro de carga de 12 circuitos en Col. Fundadores. Recuerda revisar tus pastillas térmicas antes de la temporada de calor.",
      postType: "Proyecto terminado",
      likesCount: 24,
      dateLabel: "Hace 2 horas",
    },
    {
      id: "demo_post_2",
      authorId: "demo_owner_sofia",
      authorName: "Arq. Sofía Villarreal",
      authorProfession: "Arquitecta",
      authorLocality: "Nueva Rosita, Coahuila",
      title: "3 claves antes de iniciar tu remodelación",
      content: "Define tu presupuesto con 15% de reserva, valida orientación solar para ahorrar aire acondicionado y solicita planos ejecutivos claros.",
      postType: "Consejo profesional",
      likesCount: 31,
      dateLabel: "Ayer",
    },
  ];

  const DEMO_REVIEWS = [
    {
      id: "demo_rev_1",
      authorId: "demo_client_a",
      authorName: "Jorge Treviño",
      professionalId: "demo_pro_carlos_elec",
      requestId: "demo_req_1",
      serviceType: "Revisión de centro de carga",
      rating: 5,
      comment: "Llegó en menos de una hora en Sabinas, detectó la falla en la pastilla térmica y dejó todo etiquetado y seguro.",
      dateLabel: "Hace 3 días",
    },
    {
      id: "demo_rev_2",
      authorId: "demo_client_b",
      authorName: "Patricia Flores",
      professionalId: "demo_pro_carlos_elec",
      requestId: "demo_req_2",
      serviceType: "Preparación minisplit",
      rating: 5,
      comment: "Muy profesional y limpio al trabajar. Precio justo desde el inicio.",
      dateLabel: "Hace 1 semana",
    },
    {
      id: "demo_rev_3",
      authorId: "demo_client_c",
      authorName: "Luis Fernando Garza",
      professionalId: "demo_pro_sofia_arq",
      requestId: "demo_req_3",
      serviceType: "Planos arquitectónicos",
      rating: 5,
      comment: "Excelentes planos y seguimiento puntual en nuestra remodelación en Nueva Rosita.",
      dateLabel: "Hace 5 días",
    },
    {
      id: "demo_rev_4",
      authorId: "demo_client_d",
      authorName: "Andrea Morales",
      professionalId: "demo_pro_renata_beauty",
      requestId: "demo_req_4",
      serviceType: "Maquillaje social",
      rating: 5,
      comment: "El maquillaje duró intacto toda la noche y fue súper amable.",
      dateLabel: "Hace 4 días",
    },
    {
      id: "demo_rev_5",
      authorId: "demo_client_e",
      authorName: "Rosa María Valdez",
      professionalId: "demo_pro_laura_enf",
      requestId: "demo_req_5",
      serviceType: "Cuidado en domicilio",
      rating: 5,
      comment: "Trato muy humano, puntualidad y gran experiencia con adultos mayores.",
      dateLabel: "Hace 2 días",
    },
  ];

  // Calculators matching Kotlin implementation
  function calculateSplit(grossAmountMxn, commissionRatePercent = 20) {
    const safeGross = Math.min(500000, Math.max(50, Math.round(Number(grossAmountMxn) || 0)));
    const safeRate = 20;
    const platformFeeMxn = Math.round((safeGross * safeRate) / 100);
    const workerNetMxn = safeGross - platformFeeMxn;
    return {
      grossAmountMxn: safeGross,
      commissionRatePercent: safeRate,
      platformFeeMxn,
      workerNetMxn,
      workerPercent: 80,
    };
  }

  function formatMxn(amount) {
    return `$${Math.round(Number(amount) || 0).toLocaleString("es-MX")} MXN`;
  }

  function generateReference() {
    return `WL-PAY-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
  }

  function sanitizeClabe(value) {
    return String(value || "").replace(/\D/g, "").slice(0, 18);
  }

  function isValidClabeFormat(clabe) {
    return /^\d{18}$/.test(clabe);
  }

  function hasValidBanxicoCheckDigit(clabe) {
    if (!isValidClabeFormat(clabe)) return false;
    const weights = [3, 7, 1];
    let sum = 0;
    for (let i = 0; i < 17; i++) {
      sum += (Number(clabe[i]) * weights[i % 3]) % 10;
    }
    const expected = (10 - (sum % 10)) % 10;
    return Number(clabe[17]) === expected;
  }

  function detectBankFromClabe(clabe) {
    if (!clabe || clabe.length < 3) return null;
    return BANK_CODES[clabe.slice(0, 3)] || null;
  }

  function maskClabe(clabe) {
    const clean = sanitizeClabe(clabe);
    if (clean.length < 4) return "Sin registrar";
    return `•••• •••• •••• ••${clean.slice(-4)}`;
  }

  function summarizeWorkerEarnings(transactions, workerId) {
    const workerTxs = transactions.filter((t) => t.professionalOwnerId === workerId);
    const settled = workerTxs.filter((t) => t.splitStatus === "settled_to_worker");
    const escrow = workerTxs.filter((t) => t.splitStatus === "retained_in_escrow");
    return {
      totalAccumulatedGrossMxn: workerTxs.reduce((acc, t) => acc + t.grossAmountMxn, 0),
      retainedCommissionsMxn: workerTxs.reduce((acc, t) => acc + t.platformFeeMxn, 0),
      netAvailableForTransferMxn: settled.reduce((acc, t) => acc + t.workerNetMxn, 0),
      netInEscrowMxn: escrow.reduce((acc, t) => acc + t.workerNetMxn, 0),
      totalWorkerNetMxn: workerTxs.reduce((acc, t) => acc + t.workerNetMxn, 0),
      completedServicesCount: settled.length,
      pendingReleaseCount: escrow.length,
      recentTransactions: workerTxs.slice(0, 5),
    };
  }

  function summarizeReviews(reviews) {
    if (!reviews.length) {
      return { averageRating: 0, totalCount: 0, starCounts: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };
    }
    const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;
    reviews.forEach((r) => {
      const s = Math.min(5, Math.max(1, Math.round(r.rating)));
      starCounts[s] += 1;
      sum += s;
    });
    return { averageRating: sum / reviews.length, totalCount: reviews.length, starCounts };
  }

  function ratingFeedbackLabel(stars) {
    return {
      1: "Malo — No cumplió con lo esperado",
      2: "Regular — Puede mejorar",
      3: "Bueno — Trabajo aceptable",
      4: "Muy bueno — Recomendable",
      5: "Excelente — Superó mis expectativas",
    }[stars] || "Excelente";
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildDefaultAccounts() {
    return {
      "cliente@worklink.mx": {
        userId: "user_local_1",
        userProfile: {
          fullName: "Ana Laura Garza",
          email: "cliente@worklink.mx",
          phone: "8611234567",
          locality: LOCALITIES[0],
          role: "client",
          specialty: "",
          category: "",
          bio: "Cliente en Sabinas y la Región Carbonífera.",
          startingPrice: 0,
          experienceYears: 0,
          bankName: "",
          accountHolderName: "",
          payoutClabe: "",
        },
      },
      "carlos@worklink.mx": {
        userId: "demo_owner_carlos",
        userProfile: {
          fullName: "Ing. Carlos Méndez",
          email: "carlos@worklink.mx",
          phone: "8611002233",
          locality: "Sabinas, Coahuila",
          role: "professional",
          specialty: "Electricistas",
          category: "Construcción y mantenimiento",
          bio: "Especialista en instalaciones eléctricas residenciales, centros de carga y revisión de cortocircuitos.",
          startingPrice: 380,
          experienceYears: 9,
          bankName: "BBVA México",
          accountHolderName: "Carlos Méndez",
          payoutClabe: "012580001234567892",
        },
      },
      [ADMIN_EMAIL.toLowerCase()]: {
        userId: "user_admin_worklink",
        userProfile: {
          fullName: "Dulce Zamora",
          email: ADMIN_EMAIL,
          phone: "8610000000",
          locality: LOCALITIES[0],
          role: "both",
          specialty: "Administración WorkLink",
          category: CATEGORIES[0].name,
          bio: "Administradora de plataforma WorkLink.",
          startingPrice: 500,
          experienceYears: 5,
          bankName: "Banorte",
          accountHolderName: "Dulce Zamora",
          payoutClabe: "",
        },
      },
    };
  }

  function isWorkerOrAdminProfile(user = state.userProfile) {
    if (!user) return false;
    const isAdmin = (user.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();
    return user.role === "professional" || user.role === "both" || isAdmin;
  }

  function isWorkerOnlyProfile(user = state.userProfile) {
    return (user?.role || "client") === "professional";
  }

  function isAdminProfile(user = state.userProfile) {
    return Boolean(user && (user.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase());
  }

  function isAllowedSafePaymentMethod(method) {
    const clean = String(method || "").trim();
    if (!clean) return false;
    const lower = clean.toLowerCase();
    const forbidden = ["tarjeta", "visa", "mastercard", "amex", "debito", "débito", "credito", "crédito", "cvv"];
    if (forbidden.some((k) => lower.includes(k))) return false;
    return PAYMENT_METHODS.includes(clean) || clean === "Pasarela integrada (SPEI / Efectivo)";
  }

  function buildGatewayInstructions(method, reference, amountMxn) {
    const safeMethod = isAllowedSafePaymentMethod(method) ? method : PAYMENT_METHODS[0];
    const cleanRef = String(reference || "WL-PREVIA").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    const barcodeRef = `9900-${cleanRef.slice(-8).padStart(8, "0")}-${(Number(amountMxn || 0) % 90) + 10}`;
    const clabe = state?.platformBankConfig?.clabe || "072580001234567891";
    const formattedAmount = formatMxn(amountMxn || 0);

    if (safeMethod.includes("SPEI")) {
      return {
        channelBadge: "Transferencia SPEI protegida",
        destinationLabel: "CLABE de resguardo WorkLink",
        destinationValue: clabe,
        summaryText: `Transfiere ${formattedAmount} desde tu banca móvil usando el concepto ${reference || "WL-PREVIA"}. Nunca guardamos datos de tarjetas.`,
        antiCardGuarantee: "Prohibido el uso o almacenamiento de tarjetas bancarias.",
      };
    }
    if (safeMethod.includes("OXXO")) {
      return {
        channelBadge: "Pago en efectivo · OXXO Pay",
        destinationLabel: "Referencia en caja OXXO",
        destinationValue: barcodeRef,
        summaryText: `Presenta esta referencia en cualquier OXXO y deposita ${formattedAmount} en efectivo.`,
        antiCardGuarantee: "Pago 100% sin tarjetas ni datos financieros sensibles.",
      };
    }
    if (safeMethod.includes("7-Eleven")) {
      return {
        channelBadge: "Pago en efectivo · 7-Eleven",
        destinationLabel: "Código de depósito 7-Eleven",
        destinationValue: barcodeRef,
        summaryText: `Indica pago de servicios WorkLink en 7-Eleven por ${formattedAmount} con este código.`,
        antiCardGuarantee: "Pago 100% sin tarjetas ni datos financieros sensibles.",
      };
    }
    return {
      channelBadge: "Efectivo · Soriana y tiendas afiliadas",
      destinationLabel: "Folio de pago en establecimiento",
      destinationValue: barcodeRef,
      summaryText: `Deposita ${formattedAmount} en efectivo en cajas de Soriana o tiendas afiliadas presentando este folio.`,
      antiCardGuarantee: "Prohibido el uso o almacenamiento de tarjetas bancarias.",
    };
  }

  function renderGatewayInstructionsCard(method, amountMxn, reference = "WL-PREVIA") {
    const info = buildGatewayInstructions(method, reference, amountMxn);
    return `
      <div class="gateway-box">
        <div style="display:flex; align-items:center; gap:6px; font-weight:800; font-size:13px; color:var(--navy);">
          <span class="material-symbols-rounded" style="font-size:18px; color:var(--turquoise-dark);">lock</span>
          ${escapeHtml(info.channelBadge)}
        </div>
        <div class="gateway-code">
          <div style="font-family:inherit; font-size:11px; font-weight:600; color:var(--muted); margin-bottom:2px;">${escapeHtml(info.destinationLabel)}</div>
          ${escapeHtml(info.destinationValue)}
        </div>
        <div style="font-size:12px; color:var(--navy); line-height:1.4;">${escapeHtml(info.summaryText)}</div>
        <div class="anti-card-pill">
          <span class="material-symbols-rounded" style="font-size:15px;">verified_user</span>
          ${escapeHtml(info.antiCardGuarantee)}
        </div>
      </div>
    `;
  }

  function evaluateAccountStatus(strikeCount) {
    if (strikeCount >= MAX_STRIKES) return "suspended";
    if (strikeCount === MAX_STRIKES - 1) return "warned";
    return "active";
  }

  function reasonLabel(code) {
    return INFRACTION_REASONS.find((r) => r.code === code)?.label || "Incumplimiento reportado";
  }

  function disputeStatusLabel(status) {
    return (
      {
        open: "Abierta · esperando respuesta",
        under_review: "En revisión bilateral",
        resolved_for_client: "Resuelta a favor del cliente",
        resolved_for_worker: "Resuelta a favor del trabajador",
        dismissed: "Cerrada sin sanción",
      }[status] || "En seguimiento"
    );
  }

  function getUserSanction(userId = state.currentUserId, userName = "") {
    const existing = state.sanctionsByUserId?.[userId];
    if (existing) return existing;
    return {
      userId,
      userName: userName || state.userProfile?.fullName || "Usuario WorkLink",
      strikeCount: 0,
      maxStrikes: MAX_STRIKES,
      accountStatus: "active",
      lastReason: "",
      infractionHistory: [],
      suspendedAtMillis: 0,
    };
  }

  function isCurrentUserSuspended() {
    if (isAdminProfile()) return false;
    return getUserSanction(state.currentUserId).accountStatus === "suspended";
  }

  function hasReqCheckIn(req) {
    return Number(req.checkInAtMillis || 0) > 0 && Array.isArray(req.beforePhotos) && req.beforePhotos.length > 0;
  }

  function hasReqCheckOut(req) {
    return Number(req.checkOutAtMillis || 0) > 0 && Array.isArray(req.afterPhotos) && req.afterPhotos.length > 0;
  }

  function hasCompleteWorkerEvidence(req) {
    return hasReqCheckIn(req) && hasReqCheckOut(req);
  }

  function createInitialState() {
    return {
      signedIn: false,
      currentUserId: "user_local_1",
      userProfile: null,
      accountsByEmail: buildDefaultAccounts(),
      onboardingStep: 1,
      route: "home",
      routeParam: null,
      profileTab: 0,
      searchQuery: "",
      selectedCategory: "",
      selectedLocality: "",
      minRating: 0,
      professionals: [...DEMO_PROS],
      opportunities: [...DEMO_OPPS],
      posts: [...DEMO_POSTS],
      likedPostIds: [],
      reviews: [...DEMO_REVIEWS],
      applications: [],
      serviceRequests: [
        {
          id: "req_demo_sample",
          clientId: "user_local_1",
          clientName: "Ana Laura Garza",
          professionalId: "demo_pro_carlos_elec",
          professionalOwnerId: "demo_owner_carlos",
          professionalName: "Ing. Carlos Méndez",
          profession: "Electricistas",
          serviceType: "Instalación de centro de carga",
          description: "Revisión general y cambio de pastilla principal de 40A.",
          locality: "Sabinas, Coahuila",
          preferredSchedule: "Mañana 10:00 AM",
          agreedAmountMxn: 1000,
          commissionRatePercent: 20,
          platformFeeMxn: 200,
          workerNetMxn: 800,
          paymentStatus: "paid_held",
          paymentMethod: "Depósito en efectivo · OXXO",
          paymentReference: "WL-PAY-DEMO20",
          status: "pending",
          rated: false,
          checkInLat: 0,
          checkInLng: 0,
          checkInLabel: "",
          checkInAtMillis: 0,
          beforePhotos: [],
          checkOutLat: 0,
          checkOutLng: 0,
          checkOutLabel: "",
          checkOutAtMillis: 0,
          afterPhotos: [],
          disputeId: "",
          hasActiveDispute: false,
          createdAtLabel: "Hoy",
        },
      ],
      paymentTransactions: [
        {
          id: "tx_demo_sample",
          requestId: "req_demo_sample",
          clientId: "user_local_1",
          clientName: "Ana Laura Garza",
          professionalId: "demo_pro_carlos_elec",
          professionalOwnerId: "demo_owner_carlos",
          professionalName: "Ing. Carlos Méndez",
          serviceType: "Instalación de centro de carga",
          grossAmountMxn: 1000,
          commissionRatePercent: 20,
          platformFeeMxn: 200,
          workerNetMxn: 800,
          paymentMethod: "Depósito en efectivo · OXXO",
          splitStatus: "retained_in_escrow",
          transactionReference: "WL-PAY-DEMO20",
        },
      ],
      disputes: [],
      sanctionsByUserId: {},
      chatMessages: {
        req_demo_sample: [
          {
            id: "msg_1",
            senderId: "demo_owner_carlos",
            senderName: "Ing. Carlos Méndez",
            text: "¡Hola! Ya recibí tu solicitud de instalación. Confírmame si habrá alguien en domicilio a las 10:00 AM.",
          },
        ],
      },
      notifications: [
        {
          id: "notif_welcome",
          recipientId: "all",
          senderId: "system",
          title: "Bienvenido a WorkLink",
          body: "Tu plataforma local con pasarela segura SPEI/Efectivo (sin tarjetas), evidencia GPS/foto y alertas en tiempo real está lista.",
          type: "system",
          relatedId: "",
          readFlag: false,
        },
      ],
      platformBankConfig: {
        adminEmail: ADMIN_EMAIL,
        bankName: "Banorte",
        accountHolderName: "WorkLink Servicios S.A. de C.V.",
        clabe: "072580001234567891",
        rfc: "WLS260101ABC",
        retentionRatePercent: 20,
      },
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const defaults = createInitialState();
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      const merged = {
        ...defaults,
        ...parsed,
        accountsByEmail: {
          ...defaults.accountsByEmail,
          ...(parsed.accountsByEmail || {}),
        },
        sanctionsByUserId: {
          ...(parsed.sanctionsByUserId || {}),
        },
        disputes: Array.isArray(parsed.disputes) ? parsed.disputes : [],
      };
      // Migrate older sample requests and forbidden card payment methods
      merged.serviceRequests = (merged.serviceRequests || []).map((r) => ({
        ...r,
        professionalOwnerId:
          r.id === "req_demo_sample" && r.professionalOwnerId === r.clientId
            ? "demo_owner_carlos"
            : r.professionalOwnerId,
        paymentMethod: isAllowedSafePaymentMethod(r.paymentMethod)
          ? r.paymentMethod
          : "Depósito en efectivo · OXXO",
        beforePhotos: Array.isArray(r.beforePhotos) ? r.beforePhotos : [],
        afterPhotos: Array.isArray(r.afterPhotos) ? r.afterPhotos : [],
      }));
      merged.paymentTransactions = (merged.paymentTransactions || []).map((t) => ({
        ...t,
        professionalOwnerId:
          t.id === "tx_demo_sample" && t.professionalOwnerId === t.clientId
            ? "demo_owner_carlos"
            : t.professionalOwnerId,
        paymentMethod: isAllowedSafePaymentMethod(t.paymentMethod)
          ? t.paymentMethod
          : "Depósito en efectivo · OXXO",
      }));
      return merged;
    } catch {
      return createInitialState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota
    }
  }

  function showToast(message) {
    const root = document.getElementById("toast-root");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    root.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3800);
  }

  function pushNotification({ recipientId = state.currentUserId, title, body, type = "system", relatedId = "", showBanner = true }) {
    const notif = {
      id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      recipientId,
      senderId: "worklink_realtime",
      title,
      body,
      type,
      relatedId,
      readFlag: false,
    };
    state.notifications.unshift(notif);
    saveState();

    if (showBanner && (recipientId === state.currentUserId || recipientId === "all")) {
      showToast(`${title}: ${body}`);
      if ("Notification" in window && Notification.permission === "granted") {
        try {
          new Notification(title, { body });
        } catch {
          // ignore browser restriction
        }
      }
    }
  }

  function getProWithStats(pro) {
    const proReviews = state.reviews.filter((r) => r.professionalId === pro.id);
    const summary = summarizeReviews(proReviews);
    return {
      ...pro,
      rating: summary.totalCount ? summary.averageRating : 5.0,
      reviewCount: summary.totalCount,
      reviewsList: proReviews,
      summary,
    };
  }

  function navigate(route, param = null) {
    if (isWorkerOnlyProfile() && ["search", "pro_detail", "service_request"].includes(route)) {
      state.route = "home";
      state.routeParam = null;
    } else {
      state.route = route;
      state.routeParam = param;
    }
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getInitials(name) {
    return (name || "WL")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("") || "WL";
  }

  function renderAvatarHtml(photoDataUrl, name, sizePx = 52, fontSizePx = 17, idAttr = "") {
    const idPart = idAttr ? ` id="${idAttr}"` : "";
    if (photoDataUrl) {
      return `<div${idPart} class="avatar-circle" style="width:${sizePx}px; height:${sizePx}px;"><img src="${photoDataUrl}" alt="Foto de ${escapeHtml(name)}" /></div>`;
    }
    return `<div${idPart} class="avatar-circle" style="width:${sizePx}px; height:${sizePx}px; font-size:${fontSizePx}px;">${getInitials(name)}</div>`;
  }

  function syncProfilePhotoToDirectory(photoDataUrl) {
    if (!state.userProfile) return;
    state.userProfile.photoDataUrl = photoDataUrl;
    persistCurrentAccount(state.userProfile);
    if (state.userProfile.role === "professional" || state.userProfile.role === "both") {
      const idx = (state.professionals || []).findIndex(
        (p) => p.ownerId === state.currentUserId || p.id === `pro_${state.currentUserId}`
      );
      if (idx >= 0) {
        state.professionals[idx].photoDataUrl = photoDataUrl;
      }
    }
  }

  function renderModal(html, onMount) {
    const root = document.getElementById("modal-root");
    root.innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><div class="modal-card">${html}</div></div>`;
    document.getElementById("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });
    if (onMount) onMount();
  }

  function closeModal() {
    document.getElementById("modal-root").innerHTML = "";
  }

  // --- Screens ---
  function renderAuthScreen() {
    const accounts = Object.values(state.accountsByEmail || {});
    const defaultEmail = state.userProfile?.email || "cliente@worklink.mx";
    const defaultName = state.userProfile?.fullName || "Ana Laura Garza";

    return `
      <div class="auth-wrapper">
        <div class="auth-card">
          <div class="brand-lockup">
            ${renderBrandLogoImg("lg")}
            <div class="brand-text">
              <span class="brand-sub">Región Carbonífera · Coahuila</span>
            </div>
          </div>
          <div>
            <h2>Conecta con el talento local que necesitas</h2>
            <p style="color: var(--muted); font-size: 14px; margin-top: 6px;">
              Contrata profesionales verificados, realiza pagos digitales protegidos en garantía y recibe alertas en tiempo real.
            </p>
          </div>
          ${
            accounts.length
              ? `
            <div class="field">
              <label>Cuentas guardadas (acceso rápido)</label>
              <div class="chip-group">
                ${accounts
                  .map((acc) => {
                    const roleTag =
                      acc.userProfile.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()
                        ? "Admin"
                        : acc.userProfile.role === "professional"
                        ? "Trabajador"
                        : acc.userProfile.role === "both"
                        ? "Ambos"
                        : "Cliente";
                    return `<button type="button" class="chip" data-quick-account="${escapeHtml(acc.userProfile.email)}">${escapeHtml(
                      acc.userProfile.fullName.split(" ")[0]
                    )} · ${roleTag}</button>`;
                  })
                  .join("")}
              </div>
            </div>
          `
              : ""
          }
          <div class="field">
            <label for="login-email">Correo electrónico de Google</label>
            <input id="login-email" class="input" type="email" value="${escapeHtml(defaultEmail)}" placeholder="tucorreo@gmail.com" />
          </div>
          <div class="field">
            <label for="login-name">Nombre completo</label>
            <input id="login-name" class="input" type="text" value="${escapeHtml(defaultName)}" placeholder="Ej. Ana Laura Garza" />
          </div>
          <p id="login-account-hint" style="font-size: 12px; color: var(--turquoise-dark); font-weight: 600;"></p>
          <button id="btn-google-signin" class="btn btn-primary btn-block">
            <span class="material-symbols-rounded">login</span>
            Continuar con Google
          </button>
          <p style="font-size: 11px; color: var(--muted); text-align: center;">
            Las cuentas ya registradas entran directo a su perfil; los correos nuevos completan un registro breve.
          </p>
        </div>
      </div>
    `;
  }

  function renderOnboardingScreen() {
    const draft = state._profileDraft || {
      fullName: state.userProfile?.fullName || "Ana Laura Garza",
      email: state.userProfile?.email || "cliente@worklink.mx",
      phone: state.userProfile?.phone || "8611234567",
      locality: state.userProfile?.locality || LOCALITIES[0],
      role: state.userProfile?.role || "client",
      specialty: state.userProfile?.specialty || "Electricistas",
      category: state.userProfile?.category || CATEGORIES[2].name,
      bio: state.userProfile?.bio || "Servicios profesionales confiables en Sabinas y toda la Región Carbonífera.",
      startingPrice: state.userProfile?.startingPrice || 400,
      experienceYears: state.userProfile?.experienceYears || 5,
      photoDataUrl: state.userProfile?.photoDataUrl || "",
    };
    state._profileDraft = draft;
    const step = state.onboardingStep || 1;
    const isClientOnly = draft.role === "client";
    const totalSteps = isClientOnly ? 2 : 3;

    return `
      <div class="auth-wrapper">
        <div class="auth-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div class="brand-lockup">
              ${renderBrandLogoImg()}
              <div class="brand-text">
                <span class="pill pill-turquoise">Paso ${step} de ${totalSteps}</span>
              </div>
            </div>
            ${state.userProfile ? `<button class="link-btn" id="btn-cancel-edit">Cancelar</button>` : ""}
          </div>
          <h2>Configura tu cuenta</h2>

          ${
            step === 1
              ? `
            <div style="display:flex; align-items:center; gap:12px;">
              ${renderAvatarHtml(draft.photoDataUrl || "", draft.fullName || "WL", 58, 18)}
              <div style="flex:1;">
                <input id="ob-photo-input" type="file" accept="image/*" style="display:none;" />
                <button type="button" id="btn-ob-photo" class="btn btn-outline">
                  <span class="material-symbols-rounded">add_a_photo</span>
                  ${draft.photoDataUrl ? "Cambiar foto de perfil" : "Subir foto de perfil"}
                </button>
              </div>
            </div>
            <div class="field">
              <label>Nombre completo</label>
              <input id="ob-name" class="input" value="${escapeHtml(draft.fullName)}" />
            </div>
            <div class="field">
              <label>Teléfono de contacto (10 dígitos)</label>
              <input id="ob-phone" class="input" value="${escapeHtml(draft.phone)}" />
            </div>
            <div class="field">
              <label>Localidad principal</label>
              <select id="ob-locality" class="select">
                ${LOCALITIES.map((l) => `<option value="${l}" ${draft.locality === l ? "selected" : ""}>${l}</option>`).join("")}
              </select>
            </div>
            <button id="ob-next-1" class="btn btn-secondary btn-block">
              Siguiente <span class="material-symbols-rounded">arrow_forward</span>
            </button>
          `
              : step === 2
              ? `
            <div class="field">
              <label>¿Cómo usarás WorkLink?</label>
              <div class="chip-group" id="ob-role-chips">
                ${[
                  ["client", "Cliente (Contratar servicios)"],
                  ["professional", "Profesional / Trabajador"],
                  ["both", "Ambos roles"],
                ]
                  .map(
                    ([val, label]) =>
                      `<button type="button" class="chip ${draft.role === val ? "selected" : ""}" data-role="${val}">${label}</button>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="btn-row">
              <button id="ob-back-2" class="btn btn-outline">Atrás</button>
              ${
                isClientOnly
                  ? `<button id="ob-save-client" class="btn btn-primary">Guardar perfil</button>`
                  : `<button id="ob-next-2" class="btn btn-secondary">
                      Siguiente <span class="material-symbols-rounded">arrow_forward</span>
                    </button>`
              }
            </div>
          `
              : `
            <div class="field">
              <label>Categoría de servicio</label>
              <select id="ob-category" class="select">
                ${CATEGORIES.map((c) => `<option value="${c.name}" ${draft.category === c.name ? "selected" : ""}>${c.name}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label>Especialidad u oficio</label>
              <input id="ob-specialty" class="input" value="${escapeHtml(draft.specialty)}" placeholder="Ej. Electricista residencial" />
            </div>
            <div class="btn-row">
              <div class="field">
                <label>Tarifa base (MXN)</label>
                <input id="ob-price" class="input" type="number" value="${draft.startingPrice}" />
              </div>
              <div class="field">
                <label>Años de experiencia</label>
                <input id="ob-exp" class="input" type="number" value="${draft.experienceYears}" />
              </div>
            </div>
            <div class="field">
              <label>Descripción profesional</label>
              <textarea id="ob-bio" class="textarea">${escapeHtml(draft.bio)}</textarea>
            </div>
            <div class="btn-row">
              <button id="ob-back-3" class="btn btn-outline">Atrás</button>
              <button id="ob-save" class="btn btn-primary">Guardar perfil</button>
            </div>
          `
          }
        </div>
      </div>
    `;
  }

  function renderHomeScreen() {
    const pros = state.professionals.map(getProWithStats);
    const user = state.userProfile;
    const isWorkerOnly = isWorkerOnlyProfile(user);

    if (isWorkerOnly) {
      return `
        <div class="hero-card">
          <span class="hero-chip"><span class="material-symbols-rounded" style="font-size:16px;">location_on</span> ${escapeHtml(user.locality)}</span>
          <h1>Hola, ${escapeHtml(user.fullName.split(" ")[0])}</h1>
          <p style="opacity:0.9; font-size:14px;">Consulta oportunidades laborales abiertas y atiende directamente las solicitudes de búsqueda enviadas por clientes.</p>
          <div class="btn-row" style="margin-top:4px;">
            <button class="btn btn-secondary" data-nav="opportunities">
              <span class="material-symbols-rounded">work</span>
              Oportunidades
            </button>
            <button class="btn btn-outline" data-open-client-requests="1">
              <span class="material-symbols-rounded">assignment_ind</span>
              Solicitudes de clientes
            </button>
          </div>
        </div>

        <div class="section-header">
          <h3 class="section-title">Oportunidades laborales recientes</h3>
          <button class="link-btn" data-nav="opportunities">Explorar</button>
        </div>
        <div class="card-stack">
          ${state.opportunities.slice(0, 4).map(renderOpportunityCard).join("")}
        </div>
      `;
    }

    return `
      <div class="hero-card">
        <span class="hero-chip"><span class="material-symbols-rounded" style="font-size:16px;">location_on</span> ${escapeHtml(user.locality)}</span>
        <h1>Hola, ${escapeHtml(user.fullName.split(" ")[0])}</h1>
        <p style="opacity:0.9; font-size:14px;">Encuentra especialistas verificados en la Región Carbonífera con pago digital protegido hasta confirmar la entrega del trabajo.</p>
        <button class="search-bar-cta" id="home-search-cta">
          <span class="material-symbols-rounded">search</span>
          <span>¿Qué servicio necesitas hoy? (Plomero, Electricista, Contador...)</span>
        </button>
      </div>

      <div class="section-header">
        <h3 class="section-title">Categorías</h3>
      </div>
      <div class="category-row">
        ${CATEGORIES.map(
          (cat) => `
          <button class="category-card" data-home-cat="${escapeHtml(cat.name)}">
            <div class="category-icon"><span class="material-symbols-rounded">${cat.icon}</span></div>
            <strong style="font-size:13px; color:var(--navy);">${escapeHtml(cat.name)}</strong>
            <span style="font-size:11px; color:var(--muted);">${escapeHtml(cat.subtitle)}</span>
          </button>
        `
        ).join("")}
      </div>

      <div class="section-header">
        <h3 class="section-title">Profesionales recomendados</h3>
        <button class="link-btn" data-nav="search">Ver todos</button>
      </div>
      <div class="grid-cards">
        ${pros.slice(0, 4).map(renderProfessionalCard).join("")}
      </div>

      <div class="section-header">
        <h3 class="section-title">Oportunidades laborales recientes</h3>
        <button class="link-btn" data-nav="opportunities">Explorar</button>
      </div>
      <div class="card-stack">
        ${state.opportunities.slice(0, 2).map(renderOpportunityCard).join("")}
      </div>
    `;
  }

  function renderProfessionalCard(pro) {
    return `
      <div class="card" style="display:flex; flex-direction:column; gap:10px;">
        <div class="pro-header">
          ${renderAvatarHtml(pro.photoDataUrl || "", pro.displayName, 52, 17)}
          <div style="flex:1;">
            <strong style="font-size:15px;">${escapeHtml(pro.displayName)}</strong>
            <div style="font-size:12px; color:var(--turquoise-dark); font-weight:700;">${escapeHtml(pro.profession)}</div>
            <div style="font-size:12px; color:var(--muted);">${escapeHtml(pro.locality)} · ${pro.experienceYears} años exp.</div>
          </div>
          <span class="pill pill-amber">★ ${pro.rating.toFixed(1)} (${pro.reviewCount})</span>
        </div>
        <p style="font-size:13px; color:var(--muted); line-height:1.4;">${escapeHtml(pro.description)}</p>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-weight:800; font-size:14px;">Desde ${formatMxn(pro.startingPrice)}</span>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-outline" data-pro-detail="${pro.id}">Ver perfil</button>
            <button class="btn btn-secondary" data-pro-request="${pro.id}">Contratar</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSearchScreen() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = state.professionals
      .map(getProWithStats)
      .filter((p) => {
        const matchQ =
          !q ||
          p.displayName.toLowerCase().includes(q) ||
          p.profession.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.locality.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        const matchCat = !state.selectedCategory || p.category === state.selectedCategory;
        const matchLoc = !state.selectedLocality || p.locality === state.selectedLocality;
        const matchRating = p.rating >= state.minRating;
        return matchQ && matchCat && matchLoc && matchRating;
      });

    return `
      <div class="card card-stack" style="margin-bottom:16px;">
        <h2>Buscar talento local</h2>
        <div class="field">
          <input id="search-input" class="input" value="${escapeHtml(state.searchQuery)}" placeholder="Buscar oficio, nombre o servicio..." />
        </div>
        <div class="btn-row">
          <div class="field">
            <label>Categoría</label>
            <select id="filter-category" class="select">
              <option value="">Todas las categorías</option>
              ${CATEGORIES.map((c) => `<option value="${c.name}" ${state.selectedCategory === c.name ? "selected" : ""}>${c.name}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>Localidad</label>
            <select id="filter-locality" class="select">
              <option value="">Todas las localidades</option>
              ${LOCALITIES.map((l) => `<option value="${l}" ${state.selectedLocality === l ? "selected" : ""}>${l}</option>`).join("")}
            </select>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div class="chip-group">
            ${[
              [0, "Todas ★"],
              [4.5, "4.5+ ★"],
              [4.8, "4.8+ ★"],
            ]
              .map(
                ([val, label]) =>
                  `<button class="chip ${state.minRating === val ? "selected" : ""}" data-min-rating="${val}">${label}</button>`
              )
              .join("")}
          </div>
          <button class="link-btn" id="btn-clear-filters">Limpiar filtros</button>
        </div>
      </div>

      <p style="font-size:13px; color:var(--muted); margin-bottom:10px;">${filtered.length} profesionales encontrados</p>
      <div class="grid-cards">
        ${filtered.length ? filtered.map(renderProfessionalCard).join("") : `<div class="card">No se encontraron profesionales con esos filtros.</div>`}
      </div>
    `;
  }

  function renderProfessionalDetailScreen(proId) {
    const rawPro = state.professionals.find((p) => p.id === proId) || state.professionals[0];
    const pro = getProWithStats(rawPro);
    const pendingReviewReq = state.serviceRequests.find(
      (r) => r.professionalId === pro.id && r.clientId === state.currentUserId && r.status === "completed" && !r.rated
    );

    return `
      <div class="card-stack">
        <button class="btn btn-outline" style="align-self:flex-start;" data-nav="search">
          <span class="material-symbols-rounded">arrow_back</span> Volver
        </button>

        <div class="card card-stack">
          <div class="pro-header">
            ${renderAvatarHtml(pro.photoDataUrl || "", pro.displayName, 64, 20)}
            <div style="flex:1;">
              <h2>${escapeHtml(pro.displayName)}</h2>
              <div style="color:var(--turquoise-dark); font-weight:700;">${escapeHtml(pro.profession)} · ${escapeHtml(pro.category)}</div>
              <div style="font-size:13px; color:var(--muted); margin-top:4px;">${escapeHtml(pro.locality)} · ${pro.experienceYears} años de experiencia · Tarifa desde ${formatMxn(pro.startingPrice)}</div>
            </div>
            <span class="pill pill-amber">★ ${pro.rating.toFixed(1)} (${pro.reviewCount})</span>
          </div>
          <p style="font-size:14px; line-height:1.5;">${escapeHtml(pro.description)}</p>
          <div>
            <strong style="font-size:13px;">Servicios ofrecidos:</strong>
            <div class="chip-group" style="margin-top:8px;">
              ${pro.servicesOffered.map((s) => `<span class="pill pill-navy">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>
          <button class="btn btn-secondary btn-block" data-pro-request="${pro.id}">
            <span class="material-symbols-rounded">payments</span>
            Solicitar servicio y pagar
          </button>
        </div>

        <div class="card card-stack">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3>Reseñas y calificaciones</h3>
            <span class="pill pill-amber">★ ${pro.rating.toFixed(1)} de 5</span>
          </div>
          ${[5, 4, 3, 2, 1]
            .map((star) => {
              const count = pro.summary.starCounts[star] || 0;
              const pct = pro.summary.totalCount ? Math.round((count / pro.summary.totalCount) * 100) : 0;
              return `
                <div class="star-bar-row">
                  <span style="width:32px;">${star} ★</span>
                  <div class="star-track"><div class="star-fill" style="width:${pct}%"></div></div>
                  <span style="width:24px; text-align:right; color:var(--muted);">${count}</span>
                </div>
              `;
            })
            .join("")}

          ${
            pendingReviewReq
              ? `<button class="btn btn-primary" data-rate-req="${pendingReviewReq.id}">
                  <span class="material-symbols-rounded">star</span> Calificar servicio concluido
                </button>`
              : ""
          }

          ${
            pro.reviewsList.length
              ? pro.reviewsList
                  .map(
                    (rev) => `
                  <div style="border-top:1px solid var(--border); padding-top:10px;">
                    <div style="display:flex; justify-content:space-between;">
                      <strong>${escapeHtml(rev.authorName)}</strong>
                      <span style="color:var(--amber); font-weight:700;">${"★".repeat(rev.rating)}</span>
                    </div>
                    <p style="font-size:13px; color:var(--muted); margin-top:4px;">"${escapeHtml(rev.comment)}"</p>
                    <span style="font-size:11px; color:var(--muted);">${escapeHtml(rev.dateLabel || "Reciente")}</span>
                  </div>
                `
                  )
                  .join("")
              : `<p style="font-size:13px; color:var(--muted);">Aún no hay reseñas registradas para este profesional.</p>`
          }
        </div>
      </div>
    `;
  }

  function renderServiceRequestScreen(proId) {
    const pro = state.professionals.find((p) => p.id === proId) || state.professionals[0];
    const initialAmount = Math.max(50, pro.startingPrice || 1000);
    const split = calculateSplit(initialAmount, 20);
    const step = state._reqStep || 1;
    const draft = state._reqDraft || {
      serviceType: pro.servicesOffered[0] || pro.profession,
      description: "",
      locality: state.userProfile.locality,
      preferredSchedule: "Mañana 10:00 AM",
      amountMxn: initialAmount,
      paymentMethod: PAYMENT_METHODS[0],
    };
    state._reqDraft = draft;

    return `
      <div class="card-stack">
        <button class="btn btn-outline" style="align-self:flex-start;" data-pro-detail="${pro.id}">
          <span class="material-symbols-rounded">arrow_back</span> Volver al perfil
        </button>

        <div class="card card-stack">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <span class="pill pill-turquoise">Paso ${step} de 2</span>
              <h2 style="margin-top:6px;">Contratar a ${escapeHtml(pro.displayName)}</h2>
            </div>
          </div>

          ${
            step === 1
              ? `
            <div class="field">
              <label>Servicio requerido</label>
              <input id="req-service-type" class="input" value="${escapeHtml(draft.serviceType)}" />
            </div>
            <div class="field">
              <label>Descripción breve de lo que necesitas</label>
              <textarea id="req-description" class="textarea" placeholder="Describe ubicación, detalles o materiales...">${escapeHtml(draft.description)}</textarea>
            </div>
            <div class="btn-row">
              <div class="field">
                <label>Localidad</label>
                <select id="req-locality" class="select">
                  ${LOCALITIES.map((l) => `<option value="${l}" ${draft.locality === l ? "selected" : ""}>${l}</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <label>Fecha y horario preferido</label>
                <input id="req-schedule" class="input" value="${escapeHtml(draft.preferredSchedule)}" />
              </div>
            </div>
            <button id="req-next-step" class="btn btn-secondary btn-block">
              Siguiente: Pago protegido <span class="material-symbols-rounded">arrow_forward</span>
            </button>
          `
              : `
            <div class="field">
              <label>Monto total a pagar (MXN)</label>
              <input id="req-amount" class="input" type="number" min="50" max="500000" value="${draft.amountMxn}" />
            </div>
            <div class="field">
              <label>Método de pago seguro (sin tarjetas)</label>
              <p style="font-size:12px; color:var(--muted); margin-bottom:4px;">Solo se aceptan transferencias SPEI o depósitos en efectivo en tiendas afiliadas. Prohibido almacenar o usar tarjetas bancarias.</p>
              <div class="chip-group" id="req-method-chips">
                ${PAYMENT_METHODS.map(
                  (m) => `<button type="button" class="chip ${draft.paymentMethod === m ? "selected" : ""}" data-pay-method="${escapeHtml(m)}">${escapeHtml(m)}</button>`
                ).join("")}
              </div>
            </div>
            <div id="live-gateway-container">${renderGatewayInstructionsCard(draft.paymentMethod, draft.amountMxn, "WL-PREVIA")}</div>
            <div id="live-split-container">${renderSplitCard(calculateSplit(draft.amountMxn, 20), {
              paymentMethod: draft.paymentMethod,
              isWorkerPerspective: false,
              paymentStatus: "paid_held",
            })}</div>
            <div class="btn-row">
              <button id="req-prev-step" class="btn btn-outline">Atrás</button>
              <button id="req-confirm-pay" class="btn btn-primary">Confirmar pago y enviar solicitud</button>
            </div>
          `
          }
        </div>
      </div>
    `;
  }

  function renderSplitCard(split, optionsOrMethod = "") {
    const opts =
      typeof optionsOrMethod === "string"
        ? { paymentMethod: optionsOrMethod, isWorkerPerspective: true, paymentStatus: "" }
        : {
            paymentMethod: optionsOrMethod?.paymentMethod || "",
            isWorkerPerspective: optionsOrMethod?.isWorkerPerspective !== false,
            paymentStatus: optionsOrMethod?.paymentStatus || "",
          };

    if (!opts.isWorkerPerspective) {
      const completed = opts.paymentStatus === "released" || opts.paymentStatus === "settled_to_worker";
      return `
        <div class="split-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:13px;">Resumen de tu pago</strong>
            <span class="pill ${completed ? "pill-success" : "pill-turquoise"}">${completed ? "Pago completado" : "Pago protegido"}</span>
          </div>
          <div class="split-highlight">
            <span>Total del servicio</span>
            <span>${formatMxn(split.grossAmountMxn)}</span>
          </div>
          <p style="font-size:12px; color:var(--muted);">
            ${
              completed
                ? "Pago liberado al profesional al concluir el servicio."
                : "Tu pago queda resguardado en garantía hasta que confirmes la entrega del trabajo."
            }
          </p>
          ${opts.paymentMethod ? `<div style="font-size:11px; color:var(--muted);">Método: ${escapeHtml(opts.paymentMethod)}</div>` : ""}
        </div>
      `;
    }

    return `
      <div class="split-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:13px;">Desglose de ingreso (20% / 80%)</strong>
          <span class="pill pill-navy">Comisión fija 20%</span>
        </div>
        <div class="split-row">
          <span>Monto pagado por el cliente</span>
          <strong>${formatMxn(split.grossAmountMxn)}</strong>
        </div>
        <div class="split-row" style="color:var(--muted);">
          <span>Comisión retenida WorkLink (20%)</span>
          <strong>-${formatMxn(split.platformFeeMxn)}</strong>
        </div>
        <div class="split-divider"></div>
        <div class="split-highlight">
          <span>Total neto para el trabajador (80%)</span>
          <span>${formatMxn(split.workerNetMxn)}</span>
        </div>
        ${opts.paymentMethod ? `<div style="font-size:11px; color:var(--muted);">Método: ${escapeHtml(opts.paymentMethod)}</div>` : ""}
      </div>
    `;
  }

  function renderOpportunityCard(opp) {
    const isClientOnly = (state.userProfile?.role || "client") === "client";
    const applied = state.applications.some((a) => a.opportunityId === opp.id && a.applicantId === state.currentUserId);
    const actionHtml =
      opp.authorId === state.currentUserId
        ? `<span class="pill pill-navy">Tu publicación</span>`
        : isClientOnly
        ? ""
        : applied
        ? `<span class="pill pill-success">Postulado ✓</span>`
        : `<button class="btn btn-secondary" data-apply-opp="${opp.id}">Postularme</button>`;

    return `
      <div class="card card-stack">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <strong style="font-size:15px;">${escapeHtml(opp.projectName)}</strong>
            <div style="font-size:12px; color:var(--turquoise-dark); font-weight:700;">${escapeHtml(opp.requiredProfession)} · ${escapeHtml(opp.locality)}</div>
          </div>
          ${isClientOnly ? "" : `<span class="pill pill-turquoise">${escapeHtml(opp.budget)}</span>`}
        </div>
        <p style="font-size:13px; color:var(--muted);">${escapeHtml(opp.description)}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span style="font-size:12px; color:var(--muted);">Publicado por ${escapeHtml(opp.authorName)} · ${escapeHtml(opp.estimatedDuration)}</span>
          ${actionHtml}
        </div>
      </div>
    `;
  }

  function renderOpportunitiesScreen() {
    const isWorkerOnly = isWorkerOnlyProfile();
    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>Oportunidades laborales</h2>
          <p style="font-size:13px; color:var(--muted);">Proyectos locales en la Región Carbonífera</p>
        </div>
        ${
          isWorkerOnly
            ? ""
            : `<button id="btn-new-opp" class="btn btn-primary">
          <span class="material-symbols-rounded">add</span> Publicar proyecto
        </button>`
        }
      </div>
      <div class="card-stack">
        ${state.opportunities.map(renderOpportunityCard).join("")}
      </div>
    `;
  }

  function renderCommunityScreen() {
    return `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>Comunidad WorkLink</h2>
          <p style="font-size:13px; color:var(--muted);">Trabajos terminados, consejos y avisos locales</p>
        </div>
        <button id="btn-new-post" class="btn btn-secondary">
          <span class="material-symbols-rounded">edit_square</span> Publicar
        </button>
      </div>
      <div class="card-stack">
        ${state.posts
          .map((post) => {
            const liked = state.likedPostIds.includes(post.id);
            return `
            <div class="card card-stack">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong>${escapeHtml(post.authorName)}</strong>
                  <div style="font-size:12px; color:var(--muted);">${escapeHtml(post.authorProfession)} · ${escapeHtml(post.authorLocality)}</div>
                </div>
                <span class="pill pill-navy">${escapeHtml(post.postType)}</span>
              </div>
              <h4>${escapeHtml(post.title)}</h4>
              <p style="font-size:14px; color:var(--muted); line-height:1.45;">${escapeHtml(post.content)}</p>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:12px; color:var(--muted);">${escapeHtml(post.dateLabel || "Reciente")}</span>
                <button class="btn btn-outline" data-like-post="${post.id}">
                  <span class="material-symbols-rounded" style="color:${liked ? "var(--error)" : "var(--muted)"};">favorite</span>
                  ${post.likesCount} Me gusta
                </button>
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `;
  }

  function renderProfileScreen() {
    const user = state.userProfile;
    const unread = state.notifications.filter(
      (n) => !n.readFlag && (n.recipientId === state.currentUserId || n.recipientId === "all")
    ).length;
    const hasClabe = isValidClabeFormat(user.payoutClabe);
    const showWorkerControls = isWorkerOrAdminProfile(user);
    const isWorkerOnly = isWorkerOnlyProfile(user);
    const tabs = isWorkerOnly
      ? ["Solicitudes", "Solicitudes de clientes", "Reseñas", "Chats", "Oportunidades", "Postulaciones", "Publicaciones"]
      : ["Solicitudes", "Pagos", "Reseñas", "Chats", "Oportunidades", "Postulaciones", "Publicaciones"];

    return `
      <div class="card card-stack" style="margin-bottom:14px;">
        <div class="pro-header">
          <div id="profile-avatar-trigger" style="cursor:pointer;" title="Subir foto de perfil">
            ${renderAvatarHtml(user.photoDataUrl || "", user.fullName, 62, 20)}
          </div>
          <div style="flex:1;">
            <h2>${escapeHtml(user.fullName)}</h2>
            <div style="font-size:13px; color:var(--muted);">${escapeHtml(user.email)} · ${escapeHtml(user.phone)}</div>
            <div style="display:flex; gap:6px; margin-top:6px; flex-wrap:wrap;">
              <span class="pill pill-turquoise">${user.role === "professional" ? "Profesional" : user.role === "both" ? "Cliente y Profesional" : "Cliente"}</span>
              <span class="pill pill-navy">${escapeHtml(user.locality)}</span>
            </div>
          </div>
          <button class="btn btn-outline" id="btn-edit-profile">Editar</button>
        </div>

        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <input id="input-profile-photo" type="file" accept="image/*" style="display:none;" />
          <button type="button" class="btn btn-outline" id="btn-upload-profile-photo">
            <span class="material-symbols-rounded">add_a_photo</span>
            ${user.photoDataUrl ? "Cambiar foto de perfil" : "Subir foto de perfil"}
          </button>
        </div>

        <div class="btn-row">
          <button class="btn btn-outline" data-nav="notifications">
            <span class="material-symbols-rounded">notifications</span>
            Bandeja ${unread ? `(${unread})` : ""}
          </button>
          <button class="btn btn-outline" data-nav="business_model">
            <span class="material-symbols-rounded">business_center</span>
            Modelo de negocio
          </button>
        </div>

        ${(() => {
          const sanction = getUserSanction(state.currentUserId, user.fullName);
          const openDisputes = (state.disputes || []).filter(
            (d) =>
              (isAdminProfile() || d.participantIds?.includes(state.currentUserId)) &&
              ["open", "under_review"].includes(d.status)
          ).length;
          return `
            <button class="btn btn-outline btn-block" data-nav="disputes" style="justify-content:space-between; border-color:${
              sanction.strikeCount >= 2 ? "var(--error)" : "var(--border)"
            };">
              <span style="display:flex; align-items:center; gap:8px;">
                <span class="material-symbols-rounded">security</span>
                Protección mutua y disputas · Infracciones ${sanction.strikeCount}/${MAX_STRIKES}
              </span>
              <span class="pill ${sanction.strikeCount >= 2 ? "pill-error" : "pill-turquoise"}">
                ${openDisputes ? `${openDisputes} activa(s)` : "Abrir"}
              </span>
            </button>
          `;
        })()}

        ${
          showWorkerControls
            ? `
          <div class="btn-row">
            <button class="btn btn-outline" data-nav="bank_settings">
              <span class="material-symbols-rounded">account_balance</span>
              ${hasClabe ? `CLABE: ${escapeHtml(user.bankName)} (${maskClabe(user.payoutClabe)})` : "Configurar CLABE (80% neto)"}
            </button>
            <button class="btn btn-primary" data-nav="earnings_summary">
              <span class="material-symbols-rounded">bar_chart</span>
              Resumen de ingresos
            </button>
          </div>
        `
            : ""
        }
      </div>

      <div class="tabs-row">
        ${tabs
          .map((t, idx) => `<button class="tab-btn ${state.profileTab === idx ? "active" : ""}" data-profile-tab="${idx}">${t}</button>`)
          .join("")}
      </div>

      <div class="card-stack">
        ${renderProfileTabContent(state.profileTab)}
      </div>

      <div style="margin-top:16px;">
        <button id="btn-sign-out" class="btn btn-outline btn-block" style="color:var(--error);">
          <span class="material-symbols-rounded">logout</span> Cambiar de cuenta / Cerrar sesión
        </button>
      </div>
    `;
  }

  function renderProfileTabContent(tabIdx) {
    const isAdmin = isAdminProfile();
    const myRequests = state.serviceRequests.filter(
      (r) => isAdmin || r.clientId === state.currentUserId || r.professionalOwnerId === state.currentUserId
    );

    if (tabIdx === 0) {
      if (!myRequests.length) {
        return `<div class="card">Aún no tienes solicitudes de servicio.</div>`;
      }
      return myRequests
        .map((req) => {
          const isWorker = req.professionalOwnerId === state.currentUserId && req.clientId !== state.currentUserId;
          const split = calculateSplit(req.agreedAmountMxn || 1000, 20);
          const checkedIn = hasReqCheckIn(req);
          const checkedOut = hasReqCheckOut(req);
          const completeEvidence = hasCompleteWorkerEvidence(req);
          const workerNeedsEvidence = isWorker && !String(req.professionalOwnerId || "").startsWith("demo_") && !completeEvidence;
          const statusLabel = {
            pending: ["Pendiente", "pill-amber"],
            accepted: ["Aceptada", "pill-turquoise"],
            completed: ["Completado", "pill-success"],
            cancelled: ["Cancelada", "pill-error"],
          }[req.status] || ["Pendiente", "pill-amber"];

          return `
            <div class="card card-stack">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                  <strong>${escapeHtml(req.serviceType)}</strong>
                  <div style="font-size:12px; color:var(--muted);">
                    ${isWorker ? `Cliente: ${escapeHtml(req.clientName)}` : escapeHtml(req.professionalName)} · ${escapeHtml(req.locality)} · ${escapeHtml(req.preferredSchedule)}
                  </div>
                </div>
                <span class="pill ${statusLabel[1]}">${statusLabel[0]}</span>
              </div>
              ${renderSplitCard(split, {
                paymentMethod: req.paymentMethod,
                isWorkerPerspective: isWorker || isAdmin,
                paymentStatus: req.paymentStatus,
              })}
              ${
                req.status !== "cancelled"
                  ? `
                <div class="evidence-log-box">
                  <strong style="font-size:12px;">Bitácora de entrada/salida (GPS) y fotos</strong>
                  <div style="font-size:12px; color:${checkedIn ? "var(--success)" : "var(--muted)"};">
                    ${
                      checkedIn
                        ? `✓ Entrada GPS: ${escapeHtml(req.checkInLabel)} (${req.beforePhotos.length} foto(s) Antes)`
                        : "• Entrada GPS y foto(s) Antes pendientes"
                    }
                  </div>
                  <div style="font-size:12px; color:${checkedOut ? "var(--success)" : "var(--muted)"};">
                    ${
                      checkedOut
                        ? `✓ Salida GPS: ${escapeHtml(req.checkOutLabel)} (${req.afterPhotos.length} foto(s) Después)`
                        : "• Salida GPS y foto(s) Después pendientes"
                    }
                  </div>
                  ${
                    (req.beforePhotos || []).length
                      ? `<div class="evidence-thumbs">${req.beforePhotos
                          .map((src) => `<img class="evidence-thumb" src="${src}" alt="Foto antes" />`)
                          .join("")}</div>`
                      : ""
                  }
                  ${
                    (req.afterPhotos || []).length
                      ? `<div class="evidence-thumbs">${req.afterPhotos
                          .map((src) => `<img class="evidence-thumb" src="${src}" alt="Foto después" />`)
                          .join("")}</div>`
                      : ""
                  }
                </div>
              `
                  : ""
              }
              ${
                isWorker && ["pending", "accepted"].includes(req.status) && (!checkedIn || !checkedOut)
                  ? `
                <div class="btn-row">
                  ${
                    !checkedIn
                      ? `<button class="btn btn-primary" data-checkin-req="${req.id}"><span class="material-symbols-rounded">add_a_photo</span> Registrar entrada (GPS + Antes)</button>`
                      : `<button class="btn btn-primary" data-checkout-req="${req.id}"><span class="material-symbols-rounded">add_a_photo</span> Registrar salida (GPS + Después)</button>`
                  }
                </div>
              `
                  : ""
              }
              <div class="btn-row">
                <button class="btn btn-outline" data-open-chat="${req.id}">
                  <span class="material-symbols-rounded">chat</span> Chat
                </button>
                ${
                  isWorker && req.status === "pending"
                    ? `<button class="btn btn-secondary" data-accept-req="${req.id}">Aceptar servicio</button>`
                    : ""
                }
                ${
                  req.status === "accepted" || (!isWorker && req.status === "pending")
                    ? `<button class="btn btn-primary" ${workerNeedsEvidence ? "disabled" : ""} data-complete-req="${req.id}">${
                        !isWorker && req.paymentStatus === "paid_held" ? "Confirmar y liberar pago" : "Completar servicio"
                      }</button>`
                    : ""
                }
                ${
                  !isWorker && req.status === "completed" && !req.rated
                    ? `<button class="btn btn-secondary" data-rate-req="${req.id}">★ Calificar servicio</button>`
                    : ""
                }
              </div>
              ${
                workerNeedsEvidence && req.status === "accepted"
                  ? `<div style="font-size:12px; color:var(--error); font-weight:600;">Registra tu entrada y salida con GPS y fotos antes/después para poder concluir.</div>`
                  : ""
              }
              ${
                req.status !== "cancelled"
                  ? `<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                      <button class="btn btn-danger-text" data-dispute-req="${req.id}">
                        <span class="material-symbols-rounded" style="font-size:16px;">report_problem</span>
                        ${req.disputeId ? "Ver disputa" : "Reportar / Disputa"}
                      </button>
                      ${
                        req.status === "pending" || req.status === "accepted"
                          ? `<button class="btn btn-danger-text" data-cancel-req="${req.id}">${
                              isWorker ? "Rechazar / cancelar solicitud" : "Cancelar solicitud"
                            }</button>`
                          : ""
                      }
                    </div>`
                  : ""
              }
            </div>
          `;
        })
        .join("");
    }

    if (tabIdx === 1) {
      if (isWorkerOnlyProfile()) {
        const clientDirectRequests = state.serviceRequests.filter(
          (r) => r.professionalOwnerId === state.currentUserId && r.clientId !== state.currentUserId
        );
        const clientSearchOpportunities = state.opportunities.filter(
          (o) => o.authorId !== state.currentUserId && o.status === "open"
        );
        return `
          <div class="hero-card">
            <h3>Solicitudes de búsqueda de clientes</h3>
            <p style="font-size:13px; opacity:0.9;">Aquí se muestran únicamente las solicitudes directas y búsquedas abiertas publicadas por los clientes.</p>
          </div>

          <h4 style="margin-top:6px;">Solicitudes directas (${clientDirectRequests.length})</h4>
          ${
            clientDirectRequests.length
              ? clientDirectRequests
                  .map((req) => {
                    const statusLabel = {
                      pending: ["Pendiente", "pill-amber"],
                      accepted: ["Aceptada", "pill-turquoise"],
                      completed: ["Completado", "pill-success"],
                      cancelled: ["Cancelada", "pill-error"],
                    }[req.status] || ["Pendiente", "pill-amber"];
                    return `
                      <div class="card card-stack">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                          <div>
                            <strong>${escapeHtml(req.serviceType)}</strong>
                            <div style="font-size:12px; color:var(--muted);">Cliente: ${escapeHtml(req.clientName)} · ${escapeHtml(req.locality)} · ${escapeHtml(req.preferredSchedule)}</div>
                          </div>
                          <span class="pill ${statusLabel[1]}">${statusLabel[0]}</span>
                        </div>
                        ${req.description ? `<p style="font-size:13px; color:var(--muted);">${escapeHtml(req.description)}</p>` : ""}
                        <div class="btn-row">
                          <button class="btn btn-outline" data-open-chat="${req.id}">Chat</button>
                          ${req.status === "pending" ? `<button class="btn btn-secondary" data-accept-req="${req.id}">Aceptar</button>` : ""}
                        </div>
                      </div>
                    `;
                  })
                  .join("")
              : `<div class="card">Aún no tienes solicitudes directas enviadas por clientes.</div>`
          }

          <h4 style="margin-top:10px;">Búsquedas abiertas de clientes (${clientSearchOpportunities.length})</h4>
          ${
            clientSearchOpportunities.length
              ? clientSearchOpportunities.map(renderOpportunityCard).join("")
              : `<div class="card">No hay búsquedas abiertas de clientes por el momento.</div>`
          }
        `;
      }

      const myTxs = state.paymentTransactions.filter(
        (t) => isAdmin || t.clientId === state.currentUserId || t.professionalOwnerId === state.currentUserId
      );
      const workerTxs = myTxs.filter((t) => t.professionalOwnerId === state.currentUserId && t.clientId !== state.currentUserId);
      const clientTxs = myTxs.filter((t) => t.clientId === state.currentUserId);
      const showWorkerHero = isWorkerOrAdminProfile() || workerTxs.length > 0;
      const workerSummary = summarizeWorkerEarnings(workerTxs, state.currentUserId);

      const clientTotalPaid = clientTxs.reduce((acc, t) => acc + t.grossAmountMxn, 0);
      const clientEscrow = clientTxs.filter((t) => t.splitStatus === "retained_in_escrow").reduce((acc, t) => acc + t.grossAmountMxn, 0);
      const clientCompleted = clientTxs.filter((t) => t.splitStatus === "settled_to_worker").reduce((acc, t) => acc + t.grossAmountMxn, 0);

      const heroHtml = showWorkerHero
        ? `
          <div class="hero-card">
            <h3>Resumen de pagos e ingresos (20% / 80%)</h3>
            <div class="btn-row">
              <div><span style="font-size:12px; opacity:0.8;">Bruto acumulado</span><div style="font-size:18px; font-weight:800;">${formatMxn(workerSummary.totalAccumulatedGrossMxn)}</div></div>
              <div><span style="font-size:12px; opacity:0.8;">Comisión retenida (20%)</span><div style="font-size:18px; font-weight:800; color:var(--turquoise);">${formatMxn(workerSummary.retainedCommissionsMxn)}</div></div>
              <div><span style="font-size:12px; opacity:0.8;">Tu neto (80%)</span><div style="font-size:18px; font-weight:800;">${formatMxn(workerSummary.totalWorkerNetMxn)}</div></div>
            </div>
          </div>
        `
        : `
          <div class="hero-card">
            <h3>Resumen de tus pagos</h3>
            <div class="btn-row">
              <div><span style="font-size:12px; opacity:0.8;">Total pagado</span><div style="font-size:18px; font-weight:800;">${formatMxn(clientTotalPaid)}</div></div>
              <div><span style="font-size:12px; opacity:0.8;">En garantía</span><div style="font-size:18px; font-weight:800; color:var(--turquoise);">${formatMxn(clientEscrow)}</div></div>
              <div><span style="font-size:12px; opacity:0.8;">Completados</span><div style="font-size:18px; font-weight:800;">${formatMxn(clientCompleted)}</div></div>
            </div>
          </div>
        `;

      return `
        ${heroHtml}
        ${
          myTxs.length
            ? myTxs
                .map((tx) => {
                  const isWorker = (tx.professionalOwnerId === state.currentUserId && tx.clientId !== state.currentUserId) || isAdmin;
                  const settled = tx.splitStatus === "settled_to_worker";
                  const pillText = isWorker
                    ? settled
                      ? "Liberado al trabajador"
                      : "En garantía · Retenido"
                    : settled
                    ? "Pago completado"
                    : "Pago protegido";
                  return `
                    <div class="card card-stack">
                      <div style="display:flex; justify-content:space-between;">
                        <strong>${escapeHtml(tx.serviceType)} · ${escapeHtml(tx.transactionReference)}</strong>
                        <span class="pill ${settled ? "pill-success" : "pill-amber"}">${pillText}</span>
                      </div>
                      ${renderSplitCard(calculateSplit(tx.grossAmountMxn, 20), {
                        paymentMethod: tx.paymentMethod,
                        isWorkerPerspective: isWorker,
                        paymentStatus: tx.splitStatus,
                      })}
                    </div>
                  `;
                })
                .join("")
            : `<div class="card">Aún no tienes pagos registrados.</div>`
        }
      `;
    }

    if (tabIdx === 2) {
      const myReviews = state.reviews.filter((r) => r.authorId === state.currentUserId);
      return myReviews.length
        ? myReviews
            .map(
              (r) => `
            <div class="card">
              <div style="display:flex; justify-content:space-between;">
                <strong>${escapeHtml(r.serviceType || "Servicio")}</strong>
                <span style="color:var(--amber); font-weight:700;">${"★".repeat(r.rating)}</span>
              </div>
              <p style="font-size:13px; color:var(--muted); margin-top:4px;">"${escapeHtml(r.comment)}"</p>
            </div>
          `
            )
            .join("")
        : `<div class="card">Cuando concluyas un servicio podrás calificar al profesional aquí.</div>`;
    }

    if (tabIdx === 3) {
      return myRequests.length
        ? myRequests
            .map((req) => {
              const isWorker = req.professionalOwnerId === state.currentUserId && req.clientId !== state.currentUserId;
              return `
                <div class="card" style="display:flex; justify-content:space-between; align-items:center;">
                  <div>
                    <strong>${escapeHtml(isWorker ? req.clientName : req.professionalName)}</strong>
                    <div style="font-size:12px; color:var(--muted);">${escapeHtml(req.serviceType)}</div>
                  </div>
                  <button class="btn btn-outline" data-open-chat="${req.id}">Abrir chat</button>
                </div>
              `;
            })
            .join("")
        : `<div class="card">Aún no tienes conversaciones activas.</div>`;
    }

    if (tabIdx === 4) {
      const mine = state.opportunities.filter((o) => o.authorId === state.currentUserId);
      return mine.length
        ? mine.map(renderOpportunityCard).join("")
        : `<div class="card">No has publicado oportunidades todavía.</div>`;
    }

    if (tabIdx === 5) {
      return state.applications.length
        ? state.applications
            .map(
              (a) => `
            <div class="card">
              <strong>${escapeHtml(a.opportunityTitle)}</strong>
              <p style="font-size:13px; color:var(--muted);">${escapeHtml(a.coverNote)}</p>
              <span class="pill pill-turquoise" style="margin-top:6px;">${escapeHtml(a.proposedBudget || "Cotización enviada")}</span>
            </div>
          `
            )
            .join("")
        : `<div class="card">No te has postulado a ninguna oportunidad todavía.</div>`;
    }

    const myPosts = state.posts.filter((p) => p.authorId === state.currentUserId);
    return myPosts.length
      ? myPosts
          .map(
            (p) => `
          <div class="card">
            <strong>${escapeHtml(p.title)}</strong>
            <p style="font-size:13px; color:var(--muted); margin-top:4px;">${escapeHtml(p.content)}</p>
          </div>
        `
          )
          .join("")
      : `<div class="card">No has compartido publicaciones todavía.</div>`;
  }

  function renderBankSettingsScreen() {
    const user = state.userProfile;
    const isAdmin = (user.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();
    const pCfg = state.platformBankConfig;

    return `
      <div class="card-stack">
        <button class="btn btn-outline" style="align-self:flex-start;" data-nav="profile">
          <span class="material-symbols-rounded">arrow_back</span> Volver al perfil
        </button>

        <div class="card card-stack">
          <h2>Cuenta bancaria del trabajador (80% neto)</h2>
          <p style="font-size:13px; color:var(--muted);">Registra tu CLABE interbancaria de 18 dígitos para recibir automáticamente tu pago neto después de la comisión del 20%.</p>
          <div class="field">
            <label>CLABE Interbancaria (18 dígitos)</label>
            <input id="worker-clabe" class="input" maxlength="18" value="${escapeHtml(user.payoutClabe || "")}" placeholder="012180001234567899" />
            <span id="worker-clabe-hint" style="font-size:12px; color:var(--muted);"></span>
          </div>
          <div class="field">
            <label>Banco receptor</label>
            <select id="worker-bank" class="select">
              ${SUPPORTED_BANKS.map((b) => `<option value="${b}" ${user.bankName === b ? "selected" : ""}>${b}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>Nombre completo del titular</label>
            <input id="worker-holder" class="input" value="${escapeHtml(user.accountHolderName || user.fullName)}" />
          </div>
          <button id="btn-save-worker-bank" class="btn btn-primary">Guardar CLABE del trabajador</button>
        </div>

        <div class="card card-stack">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3>Cuenta receptora de WorkLink (Retención 20%)</h3>
            <span class="pill pill-navy">${pCfg.retentionRatePercent}% plataforma</span>
          </div>
          <p style="font-size:13px; color:var(--muted);">
            Banco: <strong>${escapeHtml(pCfg.bankName)}</strong> · Titular: <strong>${escapeHtml(pCfg.accountHolderName)}</strong> · CLABE: <strong>${maskClabe(pCfg.clabe)}</strong>
          </p>
          ${
            isAdmin
              ? `
            <div class="field">
              <label>CLABE receptora de WorkLink (18 dígitos)</label>
              <input id="plat-clabe" class="input" maxlength="18" value="${escapeHtml(pCfg.clabe)}" />
            </div>
            <div class="btn-row">
              <div class="field">
                <label>Banco</label>
                <select id="plat-bank" class="select">
                  ${SUPPORTED_BANKS.map((b) => `<option value="${b}" ${pCfg.bankName === b ? "selected" : ""}>${b}</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <label>RFC</label>
                <input id="plat-rfc" class="input" value="${escapeHtml(pCfg.rfc)}" />
              </div>
            </div>
            <div class="field">
              <label>Razón social / titular</label>
              <input id="plat-holder" class="input" value="${escapeHtml(pCfg.accountHolderName)}" />
            </div>
            <button id="btn-save-platform-bank" class="btn btn-secondary">Actualizar cuenta de retención (20%)</button>
          `
              : `<span class="pill pill-turquoise">Solo el administrador (${ADMIN_EMAIL}) puede modificar la CLABE de retención de WorkLink.</span>`
          }
        </div>
      </div>
    `;
  }

  function renderEarningsSummaryScreen() {
    const summary = summarizeWorkerEarnings(state.paymentTransactions, state.currentUserId);
    const maxVal = Math.max(
      1,
      summary.totalAccumulatedGrossMxn,
      ...summary.recentTransactions.map((t) => t.grossAmountMxn)
    );

    return `
      <div class="card-stack">
        <button class="btn btn-outline" style="align-self:flex-start;" data-nav="profile">
          <span class="material-symbols-rounded">arrow_back</span> Volver al perfil
        </button>

        <div class="hero-card">
          <span class="hero-chip">Saldo disponible para transferencia SPEI</span>
          <h1>${formatMxn(summary.netAvailableForTransferMxn)}</h1>
          <div class="btn-row">
            <div><span style="font-size:12px; opacity:0.8;">Total acumulado (Bruto)</span><div style="font-weight:800;">${formatMxn(summary.totalAccumulatedGrossMxn)}</div></div>
            <div><span style="font-size:12px; opacity:0.8;">Comisiones retenidas (20%)</span><div style="font-weight:800; color:var(--turquoise);">${formatMxn(summary.retainedCommissionsMxn)}</div></div>
            <div><span style="font-size:12px; opacity:0.8;">En garantía (por liberar)</span><div style="font-weight:800;">${formatMxn(summary.netInEscrowMxn)}</div></div>
          </div>
        </div>

        <div class="chart-box">
          <h3>Gráfica de barras · Comparativa general</h3>
          <div class="chart-legend">
            <span><span class="legend-dot" style="background:var(--navy);"></span>Total acumulado</span>
            <span><span class="legend-dot" style="background:var(--amber);"></span>Comisiones retenidas (20%)</span>
            <span><span class="legend-dot" style="background:var(--turquoise-dark);"></span>Neto disponible (80%)</span>
          </div>
          <div class="bar-chart-grid">
            ${[
              ["Acumulado", summary.totalAccumulatedGrossMxn, "var(--navy)"],
              ["Comisión 20%", summary.retainedCommissionsMxn, "var(--amber)"],
              ["Neto disp.", summary.netAvailableForTransferMxn, "var(--turquoise-dark)"],
              ["En garantía", summary.netInEscrowMxn, "#3b82f6"],
            ]
              .map(([label, val, color]) => {
                const h = Math.max(8, Math.round((val / maxVal) * 140));
                return `
                  <div class="bar-col-group">
                    <span class="bar-value-label">${formatMxn(val)}</span>
                    <div class="bar-cluster">
                      <div class="bar-item" style="height:${h}px; width:42px; max-width:75%; background:${color};"></div>
                    </div>
                    <span class="bar-axis-label">${label}</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>

        <div class="chart-box">
          <h3>Gráfica de barras · Desglose por servicio</h3>
          ${
            summary.recentTransactions.length
              ? `
            <div class="bar-chart-grid">
              ${summary.recentTransactions
                .map((tx) => {
                  const hGross = Math.max(8, Math.round((tx.grossAmountMxn / maxVal) * 140));
                  const hFee = Math.max(8, Math.round((tx.platformFeeMxn / maxVal) * 140));
                  const hNet = Math.max(8, Math.round((tx.workerNetMxn / maxVal) * 140));
                  return `
                    <div class="bar-col-group">
                      <span class="bar-value-label">${formatMxn(tx.workerNetMxn)}</span>
                      <div class="bar-cluster">
                        <div class="bar-item" title="Bruto ${formatMxn(tx.grossAmountMxn)}" style="height:${hGross}px; background:var(--navy);"></div>
                        <div class="bar-item" title="Comisión ${formatMxn(tx.platformFeeMxn)}" style="height:${hFee}px; background:var(--amber);"></div>
                        <div class="bar-item" title="Neto ${formatMxn(tx.workerNetMxn)}" style="height:${hNet}px; background:var(--turquoise-dark);"></div>
                      </div>
                      <span class="bar-axis-label">${escapeHtml(tx.serviceType)}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `
              : `<p style="font-size:13px; color:var(--muted);">Aún no tienes ingresos registrados como trabajador.</p>`
          }
        </div>
      </div>
    `;
  }

  function renderNotificationsScreen() {
    const permission = "Notification" in window ? Notification.permission : "unsupported";
    const visibleNotifs = state.notifications.filter(
      (n) => n.recipientId === state.currentUserId || n.recipientId === "all"
    );
    return `
      <div class="card-stack">
        <button class="btn btn-outline" style="align-self:flex-start;" data-nav="profile">
          <span class="material-symbols-rounded">arrow_back</span> Volver
        </button>

        <div class="card" style="background:var(--turquoise-light); border-color:var(--turquoise);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <strong>Alertas en tiempo real (Web Push / FCM)</strong>
              <p style="font-size:13px; color:var(--muted); margin-top:4px;">
                Notifica a trabajadores sobre nuevas solicitudes y a clientes sobre cambios de estado.
              </p>
            </div>
            ${
              permission === "default"
                ? `<button id="btn-enable-web-notif" class="btn btn-primary">Permitir notificaciones</button>`
                : `<span class="pill pill-success">${permission === "granted" ? "Permiso activo ✓" : "Modo en pantalla"}</span>`
            }
          </div>
        </div>

        ${
          visibleNotifs.length
            ? visibleNotifs
                .map(
                  (n) => `
                <div class="card" data-notif-id="${n.id}" style="cursor:pointer; border-color:${n.readFlag ? "var(--border)" : "var(--turquoise-dark)"}; background:${n.readFlag ? "var(--white)" : "var(--turquoise-light)"};">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong>${escapeHtml(n.title)}</strong>
                    ${!n.readFlag ? `<span class="pill pill-turquoise">Nueva</span>` : ""}
                  </div>
                  <p style="font-size:13px; color:var(--muted); margin-top:4px;">${escapeHtml(n.body)}</p>
                </div>
              `
                )
                .join("")
            : `<div class="card">No tienes notificaciones nuevas en esta cuenta.</div>`
        }
      </div>
    `;
  }

  function renderChatScreen(reqId) {
    const req = state.serviceRequests.find((r) => r.id === reqId) || state.serviceRequests[0];
    if (!req) return `<div class="card">Solicitud no encontrada.</div>`;
    const messages = state.chatMessages[req.id] || [];
    const isWorker = (req.professionalOwnerId === state.currentUserId && req.clientId !== state.currentUserId) || isAdminProfile();

    return `
      <div class="card-stack">
        <button class="btn btn-outline" style="align-self:flex-start;" data-nav="profile">
          <span class="material-symbols-rounded">arrow_back</span> Volver a solicitudes
        </button>

        <div class="card card-stack">
          <div>
            <h3>${escapeHtml(isWorker ? req.clientName : req.professionalName)}</h3>
            <span style="font-size:12px; color:var(--muted);">${escapeHtml(req.serviceType)} · ${escapeHtml(req.preferredSchedule)}</span>
          </div>
          ${renderSplitCard(calculateSplit(req.agreedAmountMxn || 1000, 20), {
            paymentMethod: req.paymentMethod,
            isWorkerPerspective: isWorker,
            paymentStatus: req.paymentStatus,
          })}
          <div class="chat-messages">
            ${
              messages.length
                ? messages
                    .map(
                      (m) => `
                    <div class="chat-bubble ${m.senderId === state.currentUserId ? "mine" : "theirs"}">
                      <div style="font-size:11px; opacity:0.75; margin-bottom:2px;">${escapeHtml(m.senderName)}</div>
                      <div>${escapeHtml(m.text)}</div>
                    </div>
                  `
                    )
                    .join("")
                : `<p style="font-size:13px; color:var(--muted);">Inicia la conversación para coordinar detalles.</p>`
            }
          </div>
          <div style="display:flex; gap:8px;">
            <input id="chat-input" class="input" placeholder="Escribe un mensaje..." />
            <button id="btn-send-chat" class="btn btn-secondary" data-chat-req="${req.id}">
              <span class="material-symbols-rounded">send</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderDisputesScreen() {
    const isAdmin = isAdminProfile();
    const mySanction = getUserSanction(state.currentUserId, state.userProfile.fullName);
    const visibleDisputes = (state.disputes || []).filter(
      (d) => isAdmin || (d.participantIds || []).includes(state.currentUserId)
    );
    const allSanctions = Object.values(state.sanctionsByUserId || {}).filter((s) => s.strikeCount > 0);

    return `
      <div class="card-stack">
        <button class="btn btn-outline" style="align-self:flex-start;" data-nav="profile">
          <span class="material-symbols-rounded">arrow_back</span> Volver al perfil
        </button>

        <div class="hero-card" style="${
          mySanction.accountStatus === "warned" ? "background:linear-gradient(135deg, #92400e, #b45309);" : ""
        }">
          <span class="hero-chip">Protocolo de protección mutua</span>
          <h2>Historial de reincidencia: ${mySanction.strikeCount} / ${MAX_STRIKES}</h2>
          <p style="font-size:13px; opacity:0.9;">
            Al acumular 3 infracciones confirmadas (falta de pago, daños a herramientas, conducta inapropiada o denuncia falsa), la cuenta se suspende definitivamente.
          </p>
        </div>

        ${
          isAdmin && allSanctions.length
            ? `
          <div class="card card-stack">
            <strong>Control administrativo de infracciones</strong>
            ${allSanctions
              .map(
                (s) => `
              <div style="font-size:13px; display:flex; justify-content:space-between; align-items:center;">
                <span>${escapeHtml(s.userName)}</span>
                <span class="pill ${s.accountStatus === "suspended" ? "pill-error" : "pill-amber"}">
                  ${s.strikeCount}/${MAX_STRIKES} · ${s.accountStatus === "suspended" ? "Suspendida" : "Activa"}
                </span>
              </div>
            `
              )
              .join("")}
          </div>
        `
            : ""
        }

        ${
          visibleDisputes.length
            ? visibleDisputes
                .map((d) => {
                  const linkedReq = state.serviceRequests.find((r) => r.id === d.requestId);
                  const canRespond =
                    (d.respondentId === state.currentUserId || d.complainantId === state.currentUserId) &&
                    ["open", "under_review"].includes(d.status);
                  const canModerate = isAdmin && ["open", "under_review"].includes(d.status);
                  return `
                  <div class="card card-stack">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                      <strong>${escapeHtml(d.serviceType)}</strong>
                      <span class="pill pill-turquoise">${escapeHtml(disputeStatusLabel(d.status))}</span>
                    </div>
                    <div style="font-size:12px; color:var(--error); font-weight:700;">
                      Motivo: ${escapeHtml(reasonLabel(d.reasonCategory))}
                    </div>
                    <p style="font-size:13px;">
                      <strong>${escapeHtml(d.complainantName)}</strong> reportó a <strong>${escapeHtml(d.respondentName)}</strong>: "${escapeHtml(d.description)}"
                    </p>
                    <div class="evidence-log-box">
                      <strong style="font-size:12px;">Auditoría GPS y fotografías del servicio</strong>
                      <div style="font-size:12px; color:var(--muted);">
                        Entrada GPS: ${d.checkInRecorded ? `✓ ${escapeHtml(d.checkInSummary)}` : "No registrada"} · Fotos Antes: ${d.beforePhotosCount}
                      </div>
                      <div style="font-size:12px; color:var(--muted);">
                        Salida GPS: ${d.checkOutRecorded ? `✓ ${escapeHtml(d.checkOutSummary)}` : "No registrada"} · Fotos Después: ${d.afterPhotosCount}
                      </div>
                      ${
                        linkedReq && (linkedReq.beforePhotos || []).length
                          ? `<div style="font-size:11px; font-weight:700;">Antes (trabajador)</div><div class="evidence-thumbs">${linkedReq.beforePhotos
                              .map((s) => `<img class="evidence-thumb" src="${s}" alt="Antes" />`)
                              .join("")}</div>`
                          : ""
                      }
                      ${
                        linkedReq && (linkedReq.afterPhotos || []).length
                          ? `<div style="font-size:11px; font-weight:700;">Después (trabajador)</div><div class="evidence-thumbs">${linkedReq.afterPhotos
                              .map((s) => `<img class="evidence-thumb" src="${s}" alt="Después" />`)
                              .join("")}</div>`
                          : ""
                      }
                    </div>
                    ${
                      (d.complainantEvidencePhotos || []).length
                        ? `<div style="font-size:11px; font-weight:700;">Evidencias de ${escapeHtml(d.complainantName)}</div><div class="evidence-thumbs">${d.complainantEvidencePhotos
                            .map((s) => `<img class="evidence-thumb" src="${s}" alt="Evidencia" />`)
                            .join("")}</div>`
                        : ""
                    }
                    ${
                      d.respondentStatement
                        ? `
                      <div style="border-top:1px solid var(--border); padding-top:8px;">
                        <p style="font-size:13px;"><strong>Respuesta de ${escapeHtml(d.respondentName)}:</strong> "${escapeHtml(d.respondentStatement)}"</p>
                        ${
                          (d.respondentEvidencePhotos || []).length
                            ? `<div class="evidence-thumbs" style="margin-top:6px;">${d.respondentEvidencePhotos
                                .map((s) => `<img class="evidence-thumb" src="${s}" alt="Evidencia contraparte" />`)
                                .join("")}</div>`
                            : ""
                        }
                      </div>
                    `
                        : ""
                    }
                    ${
                      d.resolutionNotes
                        ? `<div class="pill pill-success" style="padding:8px 12px; border-radius:10px; white-space:normal;">Resolución: ${escapeHtml(d.resolutionNotes)}</div>`
                        : ""
                    }
                    <div class="btn-row">
                      ${
                        canRespond
                          ? `<button class="btn btn-outline" data-respond-dispute="${d.id}">${
                              d.respondentId === state.currentUserId ? "Responder y subir pruebas" : "Agregar evidencia"
                            }</button>`
                          : ""
                      }
                      ${
                        canModerate
                          ? `<button class="btn btn-primary" data-resolve-dispute="${d.id}">Dictaminar y sancionar</button>`
                          : ""
                      }
                    </div>
                  </div>
                `;
                })
                .join("")
            : `<div class="card">No tienes disputas registradas. Si surge un incidente en un servicio, repórtalo desde Perfil &gt; Solicitudes.</div>`
        }
      </div>
    `;
  }

  function renderBusinessModelScreen() {
    return `
      <div class="card-stack">
        <button class="btn btn-outline" style="align-self:flex-start;" data-nav="profile">
          <span class="material-symbols-rounded">arrow_back</span> Volver
        </button>
        <div class="hero-card">
          <h2>Modelo de sostenibilidad e ingresos WorkLink</h2>
          <p style="font-size:14px; opacity:0.9;">Diseñado para impulsar el empleo independiente en la Región Carbonífera de Coahuila.</p>
        </div>
        <div class="card"><strong>1. Cobro integrado y división automática (20%)</strong><p style="font-size:13px; color:var(--muted); margin-top:4px;">Cada contratación digital retiene el 20% para la plataforma y acredita el 80% neto al trabajador.</p></div>
        <div class="card"><strong>2. Cuotas de registro y verificación</strong><p style="font-size:13px; color:var(--muted); margin-top:4px;">Membresías accesibles para destacar perfiles profesionales verificados.</p></div>
        <div class="card"><strong>3. Alianzas locales</strong><p style="font-size:13px; color:var(--muted); margin-top:4px;">Convenios con ferreterías, comercios y proveedores locales.</p></div>
        <div class="card"><strong>4. Protocolo estricto de protección mutua</strong><p style="font-size:13px; color:var(--muted); margin-top:4px;">Pagos exclusivos vía SPEI o efectivo en tiendas afiliadas (sin tarjetas), registro GPS y fotos antes/después obligatorias, disputas bilaterales y suspensión definitiva al llegar a 3 infracciones.</p></div>
      </div>
    `;
  }

  function renderSuspendedLockScreen(sanction) {
    return `
      <div class="sanction-lock">
        <span class="material-symbols-rounded" style="font-size:52px; color:var(--error);">block</span>
        <h2 style="color:var(--error);">Cuenta suspendida definitivamente</h2>
        <p style="font-size:14px; color:var(--muted);">
          Esta cuenta acumuló ${sanction.strikeCount} de ${MAX_STRIKES} infracciones bajo el protocolo de protección mutua de WorkLink.
        </p>
        <div class="card" style="text-align:left; border-color:var(--error);">
          <strong style="color:var(--error); font-size:13px;">Motivo de suspensión</strong>
          <p style="font-size:13px; margin-top:4px;">${escapeHtml(sanction.lastReason || "Incumplimiento reiterado del protocolo.")}</p>
          ${
            (sanction.infractionHistory || []).length
              ? `<ul style="font-size:12px; color:var(--muted); margin-top:8px; padding-left:18px;">${sanction.infractionHistory
                  .map((h) => `<li>${escapeHtml(h)}</li>`)
                  .join("")}</ul>`
              : ""
          }
        </div>
        <button id="btn-sign-out-suspended" class="btn btn-outline btn-block">Cerrar sesión</button>
      </div>
    `;
  }

  // --- Main Render ---
  function render() {
    const app = document.getElementById("app");
    if (!state.signedIn) {
      app.innerHTML = renderAuthScreen();
      attachAuthEvents();
      return;
    }
    if (!state.userProfile || state._editingProfile) {
      app.innerHTML = renderOnboardingScreen();
      attachOnboardingEvents();
      return;
    }

    if (isCurrentUserSuspended()) {
      const sanction = getUserSanction(state.currentUserId, state.userProfile.fullName);
      app.innerHTML = `<main class="main-content">${renderSuspendedLockScreen(sanction)}</main>`;
      document.getElementById("btn-sign-out-suspended")?.addEventListener("click", () => {
        state.signedIn = false;
        state._editingProfile = false;
        state.route = "home";
        saveState();
        render();
      });
      return;
    }

    const unread = state.notifications.filter(
      (n) => !n.readFlag && (n.recipientId === state.currentUserId || n.recipientId === "all")
    ).length;
    const isWorkerOnly = isWorkerOnlyProfile();
    const allNavItems = [
      ["home", "Inicio", "home"],
      ["search", "Buscar", "search"],
      ["opportunities", "Oportunidades", "work"],
      ["community", "Comunidad", "groups"],
      ["profile", "Perfil", "person"],
    ];
    const navItems = isWorkerOnly ? allNavItems.filter(([r]) => r !== "search") : allNavItems;

    let bodyHtml = "";
    switch (state.route) {
      case "search":
        bodyHtml = isWorkerOnly ? renderHomeScreen() : renderSearchScreen();
        break;
      case "opportunities":
        bodyHtml = renderOpportunitiesScreen();
        break;
      case "community":
        bodyHtml = renderCommunityScreen();
        break;
      case "profile":
        bodyHtml = renderProfileScreen();
        break;
      case "pro_detail":
        bodyHtml = isWorkerOnly ? renderHomeScreen() : renderProfessionalDetailScreen(state.routeParam);
        break;
      case "service_request":
        bodyHtml = isWorkerOnly ? renderHomeScreen() : renderServiceRequestScreen(state.routeParam);
        break;
      case "bank_settings":
        bodyHtml = isWorkerOrAdminProfile() ? renderBankSettingsScreen() : renderProfileScreen();
        break;
      case "earnings_summary":
        bodyHtml = isWorkerOrAdminProfile() ? renderEarningsSummaryScreen() : renderProfileScreen();
        break;
      case "notifications":
        bodyHtml = renderNotificationsScreen();
        break;
      case "disputes":
        bodyHtml = renderDisputesScreen();
        break;
      case "service_chat":
        bodyHtml = renderChatScreen(state.routeParam);
        break;
      case "business_model":
        bodyHtml = renderBusinessModelScreen();
        break;
      default:
        bodyHtml = renderHomeScreen();
    }

    app.innerHTML = `
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand-lockup" data-nav="home">
            ${renderBrandLogoImg()}
            <div class="brand-text">
              <span class="brand-sub">${escapeHtml(state.userProfile.locality)}</span>
            </div>
          </div>
          <nav class="desktop-nav">
            ${navItems
              .map(
                ([r, label, icon]) => `
              <button class="desktop-nav-btn ${state.route === r ? "active" : ""}" data-nav="${r}">
                <span class="material-symbols-rounded">${icon}</span>${label}
              </button>
            `
              )
              .join("")}
          </nav>
          <div class="topbar-actions">
            <button class="icon-btn" data-nav="notifications" aria-label="Notificaciones">
              <span class="material-symbols-rounded">notifications</span>
              ${unread ? `<span class="badge-count">${unread}</span>` : ""}
            </button>
          </div>
        </div>
      </header>
      <main class="main-content">${bodyHtml}</main>
      <nav class="bottom-nav ${isWorkerOnly ? "worker-4" : ""}">
        ${navItems
          .map(
            ([r, label, icon]) => `
          <button class="bottom-nav-btn ${state.route === r ? "active" : ""}" data-nav="${r}">
            <span class="material-symbols-rounded">${icon}</span>
            <span>${label}</span>
          </button>
        `
          )
          .join("")}
      </nav>
    `;

    attachAppEvents();
  }

  // --- Event Handlers ---
  function persistCurrentAccount(profile) {
    const emailKey = (profile?.email || "").trim().toLowerCase();
    if (!emailKey) return;
    if (!state.accountsByEmail) state.accountsByEmail = {};
    state.accountsByEmail[emailKey] = {
      userId: state.currentUserId,
      userProfile: { ...profile, email: emailKey },
    };
  }

  function attachAuthEvents() {
    const emailInput = document.getElementById("login-email");
    const nameInput = document.getElementById("login-name");
    const hintEl = document.getElementById("login-account-hint");

    const updateAccountHint = () => {
      const normalized = (emailInput?.value || "").trim().toLowerCase();
      const existing = state.accountsByEmail?.[normalized];
      if (!hintEl) return;
      if (existing?.userProfile) {
        hintEl.textContent = `Cuenta registrada (${existing.userProfile.fullName}) — entrarás directo sin repetir registro.`;
      } else if (normalized) {
        hintEl.textContent = "Correo nuevo — completarás la configuración inicial de tu perfil.";
      } else {
        hintEl.textContent = "";
      }
    };

    updateAccountHint();
    emailInput?.addEventListener("input", updateAccountHint);

    document.querySelectorAll("[data-quick-account]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const emailKey = btn.dataset.quickAccount.toLowerCase();
        const acc = state.accountsByEmail?.[emailKey];
        if (!acc) return;
        if (emailInput) emailInput.value = acc.userProfile.email;
        if (nameInput) nameInput.value = acc.userProfile.fullName;
        updateAccountHint();
      });
    });

    document.getElementById("btn-google-signin")?.addEventListener("click", () => {
      const rawEmail = (emailInput?.value || "").trim().toLowerCase();
      if (!rawEmail || !rawEmail.includes("@") || !rawEmail.includes(".")) {
        showToast("Ingresa un correo electrónico válido.");
        return;
      }
      const fullName = (nameInput?.value || "").trim() || "Usuario WorkLink";
      const existing = state.accountsByEmail?.[rawEmail];

      if (existing?.userProfile) {
        state.currentUserId = existing.userId;
        state.userProfile = { ...existing.userProfile };
        state.signedIn = true;
        state._editingProfile = false;
        state._profileDraft = null;
        state.route = "home";
        saveState();
        showToast(`Bienvenido de nuevo, ${state.userProfile.fullName.split(" ")[0]}`);
        render();
        return;
      }

      const slug = rawEmail.replace(/[^a-z0-9]/g, "_").slice(0, 28);
      state.currentUserId =
        rawEmail === ADMIN_EMAIL.toLowerCase() ? "user_admin_worklink" : `user_${slug}`;
      state.userProfile = null;
      state.signedIn = true;
      state._editingProfile = false;
      state.onboardingStep = 1;
      state._profileDraft = {
        fullName,
        email: rawEmail,
        phone: "8611234567",
        locality: LOCALITIES[0],
        role: rawEmail === ADMIN_EMAIL.toLowerCase() ? "both" : "client",
        specialty: "Electricistas",
        category: CATEGORIES[2].name,
        bio: "Servicios locales verificados en la Región Carbonífera.",
        startingPrice: 400,
        experienceYears: 5,
      };
      saveState();
      render();
    });
  }

  function attachOnboardingEvents() {
    document.getElementById("btn-cancel-edit")?.addEventListener("click", () => {
      state._editingProfile = false;
      state.onboardingStep = 1;
      saveState();
      render();
    });
    document.getElementById("btn-ob-photo")?.addEventListener("click", () => {
      document.getElementById("ob-photo-input")?.click();
    });
    document.getElementById("ob-photo-input")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFileToDataUrl(file);
        state._profileDraft = { ...state._profileDraft, photoDataUrl: dataUrl };
        showToast("Foto cargada correctamente");
        render();
      } catch {
        showToast("No se pudo procesar la foto seleccionada.");
      }
    });
    document.getElementById("ob-next-1")?.addEventListener("click", () => {
      const name = document.getElementById("ob-name").value.trim();
      const phone = document.getElementById("ob-phone").value.trim();
      const loc = document.getElementById("ob-locality").value;
      if (name.length < 2 || phone.length < 7) {
        showToast("Ingresa tu nombre completo y teléfono válido.");
        return;
      }
      state._profileDraft = { ...state._profileDraft, fullName: name, phone, locality: loc };
      state.onboardingStep = 2;
      render();
    });
    document.querySelectorAll("[data-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state._profileDraft.role = btn.dataset.role;
        render();
      });
    });
    document.getElementById("ob-back-2")?.addEventListener("click", () => {
      state.onboardingStep = 1;
      render();
    });
    document.getElementById("ob-save-client")?.addEventListener("click", () => {
      const draft = {
        ...state._profileDraft,
        role: "client",
        category: "",
        specialty: "",
        startingPrice: 0,
        experienceYears: 0,
        bio: state._profileDraft.bio || "Cliente en WorkLink.",
        photoDataUrl: state._profileDraft.photoDataUrl || state.userProfile?.photoDataUrl || "",
        bankName: state.userProfile?.bankName || "",
        accountHolderName: state.userProfile?.accountHolderName || "",
        payoutClabe: state.userProfile?.payoutClabe || "",
      };
      state.userProfile = draft;
      persistCurrentAccount(draft);
      state._editingProfile = false;
      state.onboardingStep = 1;
      saveState();
      showToast("Perfil de cliente guardado correctamente");
      render();
    });
    document.getElementById("ob-next-2")?.addEventListener("click", () => {
      state.onboardingStep = 3;
      render();
    });
    document.getElementById("ob-back-3")?.addEventListener("click", () => {
      state.onboardingStep = 2;
      render();
    });
    document.getElementById("ob-save")?.addEventListener("click", () => {
      const draft = {
        ...state._profileDraft,
        category: document.getElementById("ob-category").value,
        specialty: document.getElementById("ob-specialty").value.trim() || "Especialista",
        startingPrice: Number(document.getElementById("ob-price").value) || 350,
        experienceYears: Number(document.getElementById("ob-exp").value) || 3,
        bio: document.getElementById("ob-bio").value.trim(),
        photoDataUrl: state._profileDraft.photoDataUrl || state.userProfile?.photoDataUrl || "",
        bankName: state.userProfile?.bankName || "",
        accountHolderName: state.userProfile?.accountHolderName || "",
        payoutClabe: state.userProfile?.payoutClabe || "",
      };
      state.userProfile = draft;
      if (draft.photoDataUrl) {
        syncProfilePhotoToDirectory(draft.photoDataUrl);
      } else {
        persistCurrentAccount(draft);
      }
      state._editingProfile = false;
      state.onboardingStep = 1;
      saveState();
      showToast("Perfil guardado correctamente");
      render();
    });
  }

  function attachAppEvents() {
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => {
        if (el.dataset.nav === "profile") {
          state.profileTab = 0;
        }
        navigate(el.dataset.nav);
      });
    });

    document.querySelectorAll("[data-open-client-requests]").forEach((el) => {
      el.addEventListener("click", () => {
        state.profileTab = 1;
        navigate("profile");
      });
    });

    document.getElementById("home-search-cta")?.addEventListener("click", () => navigate("search"));
    document.querySelectorAll("[data-home-cat]").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedCategory = el.dataset.homeCat;
        navigate("search");
      });
    });

    document.querySelectorAll("[data-pro-detail]").forEach((el) => {
      el.addEventListener("click", () => navigate("pro_detail", el.dataset.proDetail));
    });
    document.querySelectorAll("[data-pro-request]").forEach((el) => {
      el.addEventListener("click", () => {
        state._reqStep = 1;
        state._reqDraft = null;
        navigate("service_request", el.dataset.proRequest);
      });
    });

    // Search filters
    document.getElementById("search-input")?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      render();
      const input = document.getElementById("search-input");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    });
    document.getElementById("filter-category")?.addEventListener("change", (e) => {
      state.selectedCategory = e.target.value;
      render();
    });
    document.getElementById("filter-locality")?.addEventListener("change", (e) => {
      state.selectedLocality = e.target.value;
      render();
    });
    document.querySelectorAll("[data-min-rating]").forEach((el) => {
      el.addEventListener("click", () => {
        state.minRating = Number(el.dataset.minRating);
        render();
      });
    });
    document.getElementById("btn-clear-filters")?.addEventListener("click", () => {
      state.searchQuery = "";
      state.selectedCategory = "";
      state.selectedLocality = "";
      state.minRating = 0;
      render();
    });

    // Service Request 2-step flow + Split 20%
    document.getElementById("req-next-step")?.addEventListener("click", () => {
      const srv = document.getElementById("req-service-type").value.trim();
      const desc = document.getElementById("req-description").value.trim();
      const loc = document.getElementById("req-locality").value;
      const sched = document.getElementById("req-schedule").value.trim();
      if (srv.length < 2 || desc.length < 3) {
        showToast("Completa el servicio y la descripción.");
        return;
      }
      state._reqDraft = { ...state._reqDraft, serviceType: srv, description: desc, locality: loc, preferredSchedule: sched };
      state._reqStep = 2;
      render();
    });
    document.getElementById("req-prev-step")?.addEventListener("click", () => {
      state._reqStep = 1;
      render();
    });
    document.getElementById("req-amount")?.addEventListener("input", (e) => {
      state._reqDraft.amountMxn = Number(e.target.value) || 50;
      const gw = document.getElementById("live-gateway-container");
      if (gw) {
        gw.innerHTML = renderGatewayInstructionsCard(state._reqDraft.paymentMethod, state._reqDraft.amountMxn, "WL-PREVIA");
      }
      const box = document.getElementById("live-split-container");
      if (box) {
        box.innerHTML = renderSplitCard(calculateSplit(state._reqDraft.amountMxn, 20), {
          paymentMethod: state._reqDraft.paymentMethod,
          isWorkerPerspective: false,
          paymentStatus: "paid_held",
        });
      }
    });
    document.querySelectorAll("[data-pay-method]").forEach((el) => {
      el.addEventListener("click", () => {
        state._reqDraft.paymentMethod = el.dataset.payMethod;
        render();
      });
    });
    document.getElementById("req-confirm-pay")?.addEventListener("click", () => {
      if (isCurrentUserSuspended()) {
        showToast("Cuenta suspendida definitivamente por 3 infracciones.");
        return;
      }
      const pro = state.professionals.find((p) => p.id === state.routeParam) || state.professionals[0];
      const draft = state._reqDraft;
      if (!isAllowedSafePaymentMethod(draft.paymentMethod)) {
        showToast("Método no autorizado. Solo SPEI o efectivo en tiendas afiliadas.");
        return;
      }
      const split = calculateSplit(draft.amountMxn, 20);
      const ref = generateReference();
      const reqId = `req_${Date.now()}`;
      const ownerId = pro.ownerId || pro.id;
      const newReq = {
        id: reqId,
        clientId: state.currentUserId,
        clientName: state.userProfile.fullName,
        professionalId: pro.id,
        professionalOwnerId: ownerId,
        professionalName: pro.displayName,
        profession: pro.profession,
        serviceType: draft.serviceType,
        description: draft.description,
        locality: draft.locality,
        preferredSchedule: draft.preferredSchedule,
        agreedAmountMxn: split.grossAmountMxn,
        commissionRatePercent: 20,
        platformFeeMxn: split.platformFeeMxn,
        workerNetMxn: split.workerNetMxn,
        paymentStatus: "paid_held",
        paymentMethod: draft.paymentMethod,
        paymentReference: ref,
        status: "pending",
        rated: false,
      };
      state.serviceRequests.unshift(newReq);
      state.paymentTransactions.unshift({
        id: `tx_${Date.now()}`,
        requestId: reqId,
        clientId: state.currentUserId,
        clientName: state.userProfile.fullName,
        professionalId: pro.id,
        professionalOwnerId: ownerId,
        professionalName: pro.displayName,
        serviceType: draft.serviceType,
        grossAmountMxn: split.grossAmountMxn,
        commissionRatePercent: 20,
        platformFeeMxn: split.platformFeeMxn,
        workerNetMxn: split.workerNetMxn,
        paymentMethod: draft.paymentMethod,
        splitStatus: "retained_in_escrow",
        transactionReference: ref,
      });
      pushNotification({
        recipientId: state.currentUserId,
        title: `Solicitud enviada · ${draft.serviceType}`,
        body: `Pago protegido por ${formatMxn(split.grossAmountMxn)} para ${pro.displayName}.`,
        type: "service_request",
        relatedId: reqId,
      });
      if (ownerId !== state.currentUserId) {
        pushNotification({
          recipientId: ownerId,
          title: `Nueva solicitud de servicio · ${draft.serviceType}`,
          body: `${state.userProfile.fullName} pagó ${formatMxn(split.grossAmountMxn)} · Comisión 20%: ${formatMxn(split.platformFeeMxn)} · Tu neto: ${formatMxn(split.workerNetMxn)}.`,
          type: "service_request",
          relatedId: reqId,
          showBanner: false,
        });
      }
      state._reqStep = 1;
      state._reqDraft = null;
      state.profileTab = 0;
      navigate("profile");
    });

    // Profile & Requests actions
    document.getElementById("btn-upload-profile-photo")?.addEventListener("click", () => {
      document.getElementById("input-profile-photo")?.click();
    });
    document.getElementById("profile-avatar-trigger")?.addEventListener("click", () => {
      document.getElementById("input-profile-photo")?.click();
    });
    document.getElementById("input-profile-photo")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageFileToDataUrl(file);
        syncProfilePhotoToDirectory(dataUrl);
        saveState();
        showToast("Foto de perfil actualizada");
        render();
      } catch {
        showToast("No se pudo actualizar tu foto de perfil.");
      }
    });
    document.getElementById("btn-edit-profile")?.addEventListener("click", () => {
      state._editingProfile = true;
      state.onboardingStep = 1;
      state._profileDraft = { ...state.userProfile };
      render();
    });
    document.querySelectorAll("[data-profile-tab]").forEach((el) => {
      el.addEventListener("click", () => {
        state.profileTab = Number(el.dataset.profileTab);
        saveState();
        render();
      });
    });
    document.querySelectorAll("[data-open-chat]").forEach((el) => {
      el.addEventListener("click", () => navigate("service_chat", el.dataset.openChat));
    });
    document.querySelectorAll("[data-accept-req]").forEach((el) => {
      el.addEventListener("click", () => {
        const req = state.serviceRequests.find((r) => r.id === el.dataset.acceptReq);
        if (!req) return;
        req.status = "accepted";
        pushNotification({
          recipientId: req.clientId,
          title: `Solicitud aceptada · ${req.serviceType}`,
          body: `${req.professionalName} aceptó tu solicitud en ${req.locality}.`,
          type: "request_status_changed",
          relatedId: req.id,
          showBanner: req.clientId === state.currentUserId,
        });
        showToast("Solicitud aceptada.");
        render();
      });
    });
    document.querySelectorAll("[data-cancel-req]").forEach((el) => {
      el.addEventListener("click", () => {
        const req = state.serviceRequests.find((r) => r.id === el.dataset.cancelReq);
        if (!req) return;
        req.status = "cancelled";
        const otherId = req.clientId === state.currentUserId ? req.professionalOwnerId : req.clientId;
        pushNotification({
          recipientId: otherId,
          title: `Solicitud cancelada · ${req.serviceType}`,
          body: `La solicitud "${req.serviceType}" cambió a cancelada.`,
          type: "request_status_changed",
          relatedId: req.id,
          showBanner: false,
        });
        showToast(`Solicitud "${req.serviceType}" cancelada.`);
        render();
      });
    });
    document.querySelectorAll("[data-checkin-req]").forEach((el) => {
      el.addEventListener("click", () => openWorkerCheckInOutModal(el.dataset.checkinReq, false));
    });
    document.querySelectorAll("[data-checkout-req]").forEach((el) => {
      el.addEventListener("click", () => openWorkerCheckInOutModal(el.dataset.checkoutReq, true));
    });
    document.querySelectorAll("[data-dispute-req]").forEach((el) => {
      el.addEventListener("click", () => {
        const req = state.serviceRequests.find((r) => r.id === el.dataset.disputeReq);
        if (!req) return;
        if (req.disputeId) {
          navigate("disputes");
        } else {
          openDisputeModal(req.id);
        }
      });
    });
    document.querySelectorAll("[data-respond-dispute]").forEach((el) => {
      el.addEventListener("click", () => openRespondDisputeModal(el.dataset.respondDispute));
    });
    document.querySelectorAll("[data-resolve-dispute]").forEach((el) => {
      el.addEventListener("click", () => openResolveDisputeModal(el.dataset.resolveDispute));
    });
    document.querySelectorAll("[data-complete-req]").forEach((el) => {
      el.addEventListener("click", () => {
        const req = state.serviceRequests.find((r) => r.id === el.dataset.completeReq);
        if (!req) return;
        const isWorker = req.professionalOwnerId === state.currentUserId && req.clientId !== state.currentUserId;
        if (isWorker && !String(req.professionalOwnerId || "").startsWith("demo_") && !hasCompleteWorkerEvidence(req)) {
          showToast("Registra tu entrada y salida con GPS y fotos antes/después para poder concluir.");
          return;
        }
        req.status = "completed";
        if (req.paymentStatus === "paid_held") req.paymentStatus = "released";
        state.paymentTransactions.forEach((tx) => {
          if (tx.requestId === req.id) tx.splitStatus = "settled_to_worker";
        });
        pushNotification({
          recipientId: req.clientId,
          title: `Servicio concluido · ${formatMxn(req.agreedAmountMxn)}`,
          body: `"${req.serviceType}" completado y pago liberado. Ya puedes calificar al profesional.`,
          type: "payment_released",
          relatedId: req.id,
          showBanner: !isWorker,
        });
        if (req.professionalOwnerId !== req.clientId) {
          pushNotification({
            recipientId: req.professionalOwnerId,
            title: `Pago neto liberado · ${formatMxn(req.workerNetMxn)}`,
            body: `Se acreditó ${formatMxn(req.workerNetMxn)} neto (80%) por "${req.serviceType}".`,
            type: "payment_released",
            relatedId: req.id,
            showBanner: isWorker,
          });
        }
        render();
      });
    });
    document.querySelectorAll("[data-rate-req]").forEach((el) => {
      el.addEventListener("click", () => openRatingModal(el.dataset.rateReq));
    });

    // Opportunities & Community
    document.getElementById("btn-new-opp")?.addEventListener("click", openNewOpportunityModal);
    document.querySelectorAll("[data-apply-opp]").forEach((el) => {
      el.addEventListener("click", () => openApplyOpportunityModal(el.dataset.applyOpp));
    });
    document.getElementById("btn-new-post")?.addEventListener("click", openNewPostModal);
    document.querySelectorAll("[data-like-post]").forEach((el) => {
      el.addEventListener("click", () => {
        const post = state.posts.find((p) => p.id === el.dataset.likePost);
        if (!post || state.likedPostIds.includes(post.id)) return;
        post.likesCount += 1;
        state.likedPostIds.push(post.id);
        saveState();
        render();
      });
    });

    // Bank CLABE settings
    const workerClabeInput = document.getElementById("worker-clabe");
    workerClabeInput?.addEventListener("input", (e) => {
      const clean = sanitizeClabe(e.target.value);
      e.target.value = clean;
      const detected = detectBankFromClabe(clean);
      if (detected) document.getElementById("worker-bank").value = detected;
      const hint = document.getElementById("worker-clabe-hint");
      if (clean.length < 18) {
        hint.textContent = `${clean.length}/18 dígitos`;
      } else {
        hint.textContent = hasValidBanxicoCheckDigit(clean)
          ? "✓ CLABE de 18 dígitos válida (dígito verificador Banxico correcto)"
          : "CLABE de 18 dígitos (verifica el último dígito Banxico)";
      }
    });
    document.getElementById("btn-save-worker-bank")?.addEventListener("click", () => {
      const clabe = sanitizeClabe(document.getElementById("worker-clabe").value);
      const bank = document.getElementById("worker-bank").value;
      const holder = document.getElementById("worker-holder").value.trim();
      if (!isValidClabeFormat(clabe) || holder.length < 2) {
        showToast("Ingresa una CLABE de 18 dígitos y nombre del titular.");
        return;
      }
      state.userProfile.payoutClabe = clabe;
      state.userProfile.bankName = bank;
      state.userProfile.accountHolderName = holder;
      persistCurrentAccount(state.userProfile);
      saveState();
      showToast("CLABE interbancaria guardada para tus transferencias (80%).");
      render();
    });
    document.getElementById("btn-save-platform-bank")?.addEventListener("click", () => {
      const clabe = sanitizeClabe(document.getElementById("plat-clabe").value);
      if (!isValidClabeFormat(clabe)) {
        showToast("La CLABE de retención debe tener 18 dígitos.");
        return;
      }
      state.platformBankConfig = {
        ...state.platformBankConfig,
        clabe,
        bankName: document.getElementById("plat-bank").value,
        rfc: document.getElementById("plat-rfc").value.trim().toUpperCase(),
        accountHolderName: document.getElementById("plat-holder").value.trim(),
      };
      saveState();
      showToast("Cuenta bancaria receptora del 20% actualizada.");
      render();
    });

    // Notifications & Chat
    document.getElementById("btn-enable-web-notif")?.addEventListener("click", async () => {
      if ("Notification" in window) {
        await Notification.requestPermission();
        render();
      }
    });
    document.querySelectorAll("[data-notif-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const n = state.notifications.find((item) => item.id === el.dataset.notifId);
        if (!n) return;
        n.readFlag = true;
        saveState();
        if (["dispute_opened", "dispute_responded", "dispute_resolved", "account_sanction"].includes(n.type)) {
          navigate("disputes");
        } else if (n.relatedId) {
          navigate("service_chat", n.relatedId);
        } else {
          render();
        }
      });
    });
    document.getElementById("btn-send-chat")?.addEventListener("click", () => {
      const reqId = document.getElementById("btn-send-chat").dataset.chatReq;
      const input = document.getElementById("chat-input");
      const text = input.value.trim();
      if (!text) return;
      if (!state.chatMessages[reqId]) state.chatMessages[reqId] = [];
      state.chatMessages[reqId].push({
        id: `msg_${Date.now()}`,
        senderId: state.currentUserId,
        senderName: state.userProfile.fullName,
        text,
      });
      saveState();
      render();
    });

    document.getElementById("btn-sign-out")?.addEventListener("click", () => {
      state.signedIn = false;
      state._editingProfile = false;
      state._profileDraft = null;
      state.route = "home";
      saveState();
      render();
    });
  }

  function openRatingModal(reqId) {
    const req = state.serviceRequests.find((r) => r.id === reqId);
    if (!req) return;
    let selectedStars = 5;
    renderModal(
      `
      <h3>Calificar a ${escapeHtml(req.professionalName)}</h3>
      <p style="font-size:13px; color:var(--muted);">Servicio: ${escapeHtml(req.serviceType)}</p>
      <div class="chip-group" id="modal-stars">
        ${[1, 2, 3, 4, 5].map((s) => `<button type="button" class="chip ${s === 5 ? "selected" : ""}" data-star="${s}">${s} ★</button>`).join("")}
      </div>
      <p id="modal-star-label" style="font-size:13px; font-weight:700; color:var(--turquoise-dark);">${ratingFeedbackLabel(5)}</p>
      <div class="field">
        <label>Tu reseña</label>
        <textarea id="modal-review-comment" class="textarea" placeholder="¿Cómo fue la puntualidad, calidad y trato?"></textarea>
      </div>
      <div class="btn-row">
        <button id="modal-cancel" class="btn btn-outline">Cancelar</button>
        <button id="modal-submit-review" class="btn btn-primary">Publicar reseña</button>
      </div>
      `,
      () => {
        document.querySelectorAll("[data-star]").forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedStars = Number(btn.dataset.star);
            document.querySelectorAll("[data-star]").forEach((b) => b.classList.toggle("selected", Number(b.dataset.star) <= selectedStars));
            document.getElementById("modal-star-label").textContent = ratingFeedbackLabel(selectedStars);
          });
        });
        document.getElementById("modal-cancel").addEventListener("click", closeModal);
        document.getElementById("modal-submit-review").addEventListener("click", () => {
          const comment = document.getElementById("modal-review-comment").value.trim();
          if (comment.length < 2) {
            showToast("Escribe un comentario breve.");
            return;
          }
          state.reviews.unshift({
            id: `rev_${Date.now()}`,
            authorId: state.currentUserId,
            authorName: state.userProfile.fullName,
            professionalId: req.professionalId,
            requestId: req.id,
            serviceType: req.serviceType,
            rating: selectedStars,
            comment,
            dateLabel: "Hoy",
          });
          req.rated = true;
          pushNotification({
            recipientId: req.professionalOwnerId,
            title: `Nueva calificación · ${selectedStars} ★`,
            body: `${state.userProfile.fullName} calificó "${req.serviceType}".`,
            type: "review_received",
            relatedId: req.id,
            showBanner: false,
          });
          showToast("¡Gracias! Tu reseña ha sido publicada.");
          closeModal();
          render();
        });
      }
    );
  }

  function openNewOpportunityModal() {
    if (isWorkerOnlyProfile()) return;
    const isClientOnly = (state.userProfile?.role || "client") === "client";
    renderModal(
      `
      <h3>Publicar oportunidad laboral</h3>
      <div class="field"><label>Nombre del proyecto</label><input id="opp-name" class="input" placeholder="Ej. Remodelación de baño" /></div>
      <div class="field"><label>Oficio requerido</label><input id="opp-prof" class="input" placeholder="Ej. Plomeros" /></div>
      ${isClientOnly ? "" : `<div class="field"><label>Presupuesto estimado</label><input id="opp-budget" class="input" placeholder="Ej. $4,500 MXN" /></div>`}
      <div class="field"><label>Descripción</label><textarea id="opp-desc" class="textarea"></textarea></div>
      <div class="btn-row">
        <button id="modal-cancel" class="btn btn-outline">Cancelar</button>
        <button id="modal-save-opp" class="btn btn-primary">Publicar</button>
      </div>
      `,
      () => {
        document.getElementById("modal-cancel").addEventListener("click", closeModal);
        document.getElementById("modal-save-opp").addEventListener("click", () => {
          const projectName = document.getElementById("opp-name").value.trim();
          const requiredProfession = document.getElementById("opp-prof").value.trim();
          const budgetEl = document.getElementById("opp-budget");
          const budget = isClientOnly ? "Por cotizar" : (budgetEl?.value.trim() || "");
          const description = document.getElementById("opp-desc").value.trim();
          if (projectName.length < 3 || description.length < 5) {
            showToast("Completa los datos del proyecto.");
            return;
          }
          state.opportunities.unshift({
            id: `opp_${Date.now()}`,
            authorId: state.currentUserId,
            authorName: state.userProfile.fullName,
            projectName,
            requiredProfession: requiredProfession || "Especialista",
            category: CATEGORIES[2].name,
            locality: state.userProfile.locality,
            budget: budget || "Por cotizar",
            estimatedDuration: "Por acordar",
            description,
            status: "open",
          });
          saveState();
          closeModal();
          showToast("Oportunidad publicada.");
          render();
        });
      }
    );
  }

  function openApplyOpportunityModal(oppId) {
    if ((state.userProfile?.role || "client") === "client") return;
    const opp = state.opportunities.find((o) => o.id === oppId);
    if (!opp) return;
    renderModal(
      `
      <h3>Postularme a: ${escapeHtml(opp.projectName)}</h3>
      <div class="field"><label>Cotización propuesta</label><input id="app-budget" class="input" placeholder="${escapeHtml(opp.budget)}" /></div>
      <div class="field"><label>Mensaje de presentación</label><textarea id="app-note" class="textarea" placeholder="Cuéntale al cliente tu experiencia..."></textarea></div>
      <div class="btn-row">
        <button id="modal-cancel" class="btn btn-outline">Cancelar</button>
        <button id="modal-send-app" class="btn btn-secondary">Enviar postulación</button>
      </div>
      `,
      () => {
        document.getElementById("modal-cancel").addEventListener("click", closeModal);
        document.getElementById("modal-send-app").addEventListener("click", () => {
          const coverNote = document.getElementById("app-note").value.trim();
          if (coverNote.length < 3) {
            showToast("Escribe un breve mensaje.");
            return;
          }
          state.applications.unshift({
            id: `app_${Date.now()}`,
            applicantId: state.currentUserId,
            opportunityId: opp.id,
            opportunityTitle: opp.projectName,
            coverNote,
            proposedBudget: document.getElementById("app-budget").value.trim() || opp.budget,
          });
          saveState();
          closeModal();
          showToast("¡Postulación enviada!");
          render();
        });
      }
    );
  }

  function openNewPostModal() {
    renderModal(
      `
      <h3>Compartir en Comunidad</h3>
      <div class="field"><label>Título</label><input id="post-title" class="input" placeholder="Ej. Instalación terminada en Sabinas" /></div>
      <div class="field"><label>Contenido</label><textarea id="post-content" class="textarea"></textarea></div>
      <div class="btn-row">
        <button id="modal-cancel" class="btn btn-outline">Cancelar</button>
        <button id="modal-save-post" class="btn btn-primary">Publicar</button>
      </div>
      `,
      () => {
        document.getElementById("modal-cancel").addEventListener("click", closeModal);
        document.getElementById("modal-save-post").addEventListener("click", () => {
          const title = document.getElementById("post-title").value.trim();
          const content = document.getElementById("post-content").value.trim();
          if (title.length < 3 || content.length < 5) {
            showToast("Completa título y contenido.");
            return;
          }
          state.posts.unshift({
            id: `post_${Date.now()}`,
            authorId: state.currentUserId,
            authorName: state.userProfile.fullName,
            authorProfession: state.userProfile.specialty || "Especialista WorkLink",
            authorLocality: state.userProfile.locality,
            title,
            content,
            postType: "Proyecto terminado",
            likesCount: 0,
            dateLabel: "Hoy",
          });
          saveState();
          closeModal();
          showToast("Publicación compartida.");
          render();
        });
      }
    );
  }

  function compressImageFileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Formato de imagen inválido."));
        img.onload = () => {
          const maxDim = 720;
          const scale = Math.min(1, maxDim / Math.max(1, img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          let q = 0.78;
          let out = canvas.toDataURL("image/jpeg", q);
          while (out.length > 160000 && q > 0.35) {
            q -= 0.12;
            out = canvas.toDataURL("image/jpeg", q);
          }
          resolve(out);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function captureBrowserGeolocation(fallbackLocality) {
    return new Promise((resolve, reject) => {
      if (!("geolocation" in navigator)) {
        reject(new Error("Tu navegador no soporta geolocalización."));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = Number(pos.coords.latitude.toFixed(5));
          const lng = Number(pos.coords.longitude.toFixed(5));
          const label = fallbackLocality ? `${fallbackLocality} · GPS ${lat}, ${lng}` : `GPS ${lat}, ${lng}`;
          resolve({ lat, lng, label });
        },
        (err) => {
          reject(new Error(err.message || "Activa los permisos de ubicación en tu navegador."));
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  }

  function openWorkerCheckInOutModal(reqId, isCheckOut) {
    const req = state.serviceRequests.find((r) => r.id === reqId);
    if (!req) return;
    let capturedLoc = null;
    let photos = [];

    renderModal(
      `
      <h3>${isCheckOut ? "Registro de salida y evidencia DESPUÉS" : "Registro de entrada y evidencia ANTES"}</h3>
      <p style="font-size:13px; color:var(--muted);">
        ${
          isCheckOut
            ? "Captura tu ubicación GPS al terminar y sube de 1 a 3 fotos del resultado final."
            : "Captura tu ubicación GPS al llegar y sube de 1 a 3 fotos del área antes de iniciar."
        }
      </p>
      <div class="evidence-log-box">
        <div id="modal-gps-status" style="font-size:13px; font-weight:700;">Ubicación GPS pendiente de captura</div>
        <button id="modal-capture-gps" type="button" class="btn btn-outline">Capturar ubicación GPS actual</button>
      </div>
      <div class="field">
        <label>${isCheckOut ? "Fotografías DESPUÉS (máx. 3)" : "Fotografías ANTES (máx. 3)"}</label>
        <input id="modal-photo-input" type="file" accept="image/*" multiple class="input" />
      </div>
      <div id="modal-photo-thumbs" class="evidence-thumbs"></div>
      <div class="btn-row">
        <button id="modal-cancel" class="btn btn-outline">Cancelar</button>
        <button id="modal-save-evidence" class="btn btn-primary">${isCheckOut ? "Guardar salida" : "Guardar entrada"}</button>
      </div>
      `,
      () => {
        document.getElementById("modal-cancel").addEventListener("click", closeModal);
        document.getElementById("modal-capture-gps").addEventListener("click", async () => {
          const statusEl = document.getElementById("modal-gps-status");
          statusEl.textContent = "Obteniendo ubicación GPS...";
          try {
            capturedLoc = await captureBrowserGeolocation(req.locality);
            statusEl.textContent = `✓ ${capturedLoc.label}`;
            statusEl.style.color = "var(--success)";
          } catch (err) {
            statusEl.textContent = err.message;
            statusEl.style.color = "var(--error)";
          }
        });
        document.getElementById("modal-photo-input").addEventListener("change", async (e) => {
          const files = Array.from(e.target.files || []).slice(0, 3);
          const encoded = [];
          for (const f of files) {
            try {
              encoded.push(await compressImageFileToDataUrl(f));
            } catch {
              // skip invalid image
            }
          }
          photos = (photos.concat(encoded)).slice(0, 3);
          document.getElementById("modal-photo-thumbs").innerHTML = photos
            .map((s) => `<img class="evidence-thumb" src="${s}" alt="Evidencia" />`)
            .join("");
        });
        document.getElementById("modal-save-evidence").addEventListener("click", () => {
          if (!capturedLoc) {
            showToast("Primero captura tu ubicación GPS.");
            return;
          }
          if (!photos.length) {
            showToast("Adjunta al menos 1 fotografía de evidencia.");
            return;
          }
          if (isCheckOut) {
            req.checkOutLat = capturedLoc.lat;
            req.checkOutLng = capturedLoc.lng;
            req.checkOutLabel = capturedLoc.label;
            req.checkOutAtMillis = Date.now();
            req.afterPhotos = photos;
          } else {
            req.checkInLat = capturedLoc.lat;
            req.checkInLng = capturedLoc.lng;
            req.checkInLabel = capturedLoc.label;
            req.checkInAtMillis = Date.now();
            req.beforePhotos = photos;
            if (req.status === "pending") req.status = "accepted";
          }
          pushNotification({
            recipientId: req.clientId,
            title: isCheckOut ? `Salida verificada · ${req.serviceType}` : `Entrada GPS registrada · ${req.serviceType}`,
            body: `${req.professionalName} registró ${isCheckOut ? "su salida" : "su llegada"} (${capturedLoc.label}).`,
            type: "request_status_changed",
            relatedId: req.id,
            showBanner: false,
          });
          saveState();
          closeModal();
          showToast(isCheckOut ? "Salida GPS y fotos DESPUÉS guardadas." : "Entrada GPS y fotos ANTES guardadas.");
          render();
        });
      }
    );
  }

  function openDisputeModal(reqId) {
    const req = state.serviceRequests.find((r) => r.id === reqId);
    if (!req) return;
    let photos = [];
    renderModal(
      `
      <h3>Reportar incidente o disputa</h3>
      <p style="font-size:13px; color:var(--muted);">Servicio: ${escapeHtml(req.serviceType)}. Ambas partes podrán adjuntar pruebas y se auditará el GPS de entrada/salida.</p>
      <div class="field">
        <label>Motivo</label>
        <select id="dispute-reason" class="select">
          ${INFRACTION_REASONS.map((r) => `<option value="${r.code}">${escapeHtml(r.label)}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <label>Descripción de los hechos</label>
        <textarea id="dispute-desc" class="textarea" placeholder="Describe lo sucedido con claridad..."></textarea>
      </div>
      <div class="field">
        <label>Fotografías de evidencia (máx. 3)</label>
        <input id="dispute-photos" type="file" accept="image/*" multiple class="input" />
      </div>
      <div id="dispute-thumbs" class="evidence-thumbs"></div>
      <div class="btn-row">
        <button id="modal-cancel" class="btn btn-outline">Cancelar</button>
        <button id="modal-submit-dispute" class="btn btn-primary" style="background:var(--error);">Enviar reporte</button>
      </div>
      `,
      () => {
        document.getElementById("modal-cancel").addEventListener("click", closeModal);
        document.getElementById("dispute-photos").addEventListener("change", async (e) => {
          const files = Array.from(e.target.files || []).slice(0, 3);
          const encoded = [];
          for (const f of files) {
            try {
              encoded.push(await compressImageFileToDataUrl(f));
            } catch {
              // ignore
            }
          }
          photos = (photos.concat(encoded)).slice(0, 3);
          document.getElementById("dispute-thumbs").innerHTML = photos
            .map((s) => `<img class="evidence-thumb" src="${s}" alt="Evidencia" />`)
            .join("");
        });
        document.getElementById("modal-submit-dispute").addEventListener("click", () => {
          const reasonCategory = document.getElementById("dispute-reason").value;
          const description = document.getElementById("dispute-desc").value.trim();
          if (description.length < 5) {
            showToast("Describe los hechos (mínimo 5 caracteres).");
            return;
          }
          const isClientComplainant = req.clientId === state.currentUserId;
          const respondentId = isClientComplainant ? req.professionalOwnerId : req.clientId;
          const respondentName = isClientComplainant ? req.professionalName : req.clientName;
          const disputeId = `disp_${Date.now()}`;
          state.disputes.unshift({
            id: disputeId,
            requestId: req.id,
            serviceType: req.serviceType,
            clientId: req.clientId,
            clientName: req.clientName,
            professionalOwnerId: req.professionalOwnerId,
            professionalName: req.professionalName,
            complainantId: state.currentUserId,
            complainantName: state.userProfile.fullName,
            complainantRole: isClientComplainant ? "client" : "worker",
            respondentId,
            respondentName,
            reasonCategory,
            description,
            complainantEvidencePhotos: photos,
            checkInRecorded: hasReqCheckIn(req),
            checkOutRecorded: hasReqCheckOut(req),
            checkInSummary: req.checkInLabel || "Sin registro de entrada",
            checkOutSummary: req.checkOutLabel || "Sin registro de salida",
            beforePhotosCount: (req.beforePhotos || []).length,
            afterPhotosCount: (req.afterPhotos || []).length,
            respondentStatement: "",
            respondentEvidencePhotos: [],
            status: "open",
            resolutionNotes: "",
            strikeAppliedToUid: "",
            participantIds: [req.clientId, req.professionalOwnerId].filter(Boolean),
          });
          req.disputeId = disputeId;
          req.hasActiveDispute = true;
          pushNotification({
            recipientId: respondentId,
            title: `Disputa abierta · ${req.serviceType}`,
            body: `${state.userProfile.fullName} reportó: ${reasonLabel(reasonCategory)}.`,
            type: "dispute_opened",
            relatedId: disputeId,
            showBanner: false,
          });
          saveState();
          closeModal();
          showToast("Reporte enviado al Centro de Disputas.");
          navigate("disputes");
        });
      }
    );
  }

  function openRespondDisputeModal(disputeId) {
    const d = state.disputes.find((x) => x.id === disputeId);
    if (!d) return;
    const isRespondent = d.respondentId === state.currentUserId;
    let photos = [];
    renderModal(
      `
      <h3>${isRespondent ? "Presentar versión y pruebas" : "Agregar evidencia adicional"}</h3>
      ${
        isRespondent
          ? `<div class="field"><label>Tu explicación de los hechos</label><textarea id="resp-statement" class="textarea">${escapeHtml(d.respondentStatement || "")}</textarea></div>`
          : ""
      }
      <div class="field">
        <label>Fotografías de respaldo (máx. 3)</label>
        <input id="resp-photos" type="file" accept="image/*" multiple class="input" />
      </div>
      <div id="resp-thumbs" class="evidence-thumbs"></div>
      <div class="btn-row">
        <button id="modal-cancel" class="btn btn-outline">Cancelar</button>
        <button id="modal-save-resp" class="btn btn-primary">Enviar</button>
      </div>
      `,
      () => {
        document.getElementById("modal-cancel").addEventListener("click", closeModal);
        document.getElementById("resp-photos").addEventListener("change", async (e) => {
          const files = Array.from(e.target.files || []).slice(0, 3);
          const encoded = [];
          for (const f of files) {
            try {
              encoded.push(await compressImageFileToDataUrl(f));
            } catch {
              // ignore
            }
          }
          photos = (photos.concat(encoded)).slice(0, 3);
          document.getElementById("resp-thumbs").innerHTML = photos
            .map((s) => `<img class="evidence-thumb" src="${s}" alt="Evidencia" />`)
            .join("");
        });
        document.getElementById("modal-save-resp").addEventListener("click", () => {
          if (isRespondent) {
            const stmt = document.getElementById("resp-statement").value.trim();
            if (stmt.length < 5) {
              showToast("Explica tu postura (mínimo 5 caracteres).");
              return;
            }
            d.respondentStatement = stmt;
            d.respondentEvidencePhotos = photos;
            d.status = "under_review";
            pushNotification({
              recipientId: d.complainantId,
              title: `Respuesta recibida · ${d.serviceType}`,
              body: `${d.respondentName} envió su respuesta y ${photos.length} evidencia(s).`,
              type: "dispute_responded",
              relatedId: d.id,
              showBanner: false,
            });
          } else {
            if (!photos.length) {
              showToast("Selecciona al menos una fotografía.");
              return;
            }
            d.complainantEvidencePhotos = (d.complainantEvidencePhotos || []).concat(photos).slice(0, 3);
          }
          saveState();
          closeModal();
          showToast("Evidencia guardada en la disputa.");
          render();
        });
      }
    );
  }

  function applyStrikeToWebUser(targetUid, targetName, reason) {
    if (!targetUid || String(targetUid).startsWith("demo_")) return;
    if (!state.sanctionsByUserId) state.sanctionsByUserId = {};
    const prev = getUserSanction(targetUid, targetName);
    const newCount = prev.strikeCount + 1;
    const newStatus = evaluateAccountStatus(newCount);
    const history = (prev.infractionHistory || []).concat(`Infracción #${newCount} · ${reason}`).slice(-10);
    state.sanctionsByUserId[targetUid] = {
      userId: targetUid,
      userName: targetName || prev.userName,
      strikeCount: newCount,
      maxStrikes: MAX_STRIKES,
      accountStatus: newStatus,
      lastReason: reason,
      infractionHistory: history,
      suspendedAtMillis: newStatus === "suspended" ? prev.suspendedAtMillis || Date.now() : 0,
    };
    pushNotification({
      recipientId: targetUid,
      title: newStatus === "suspended" ? "Cuenta suspendida definitivamente (3/3)" : `Infracción registrada (${newCount}/3)`,
      body: reason,
      type: "account_sanction",
      relatedId: targetUid,
      showBanner: false,
    });
  }

  function openResolveDisputeModal(disputeId) {
    const d = state.disputes.find((x) => x.id === disputeId);
    if (!d) return;
    renderModal(
      `
      <h3>Dictaminar disputa</h3>
      <div class="field">
        <label>Resolución</label>
        <select id="res-status" class="select">
          <option value="resolved_for_worker">A favor del trabajador (sancionar cliente)</option>
          <option value="resolved_for_client">A favor del cliente (sancionar trabajador)</option>
          <option value="dismissed">Cerrar sin sanción</option>
        </select>
      </div>
      <div class="field">
        <label>Fundamento de la resolución</label>
        <textarea id="res-notes" class="textarea" placeholder="Ej. El GPS y las fotos antes/después confirman trabajo concluido..."></textarea>
      </div>
      <div class="btn-row">
        <button id="modal-cancel" class="btn btn-outline">Cancelar</button>
        <button id="modal-confirm-res" class="btn btn-primary">Confirmar dictamen</button>
      </div>
      `,
      () => {
        document.getElementById("modal-cancel").addEventListener("click", closeModal);
        document.getElementById("modal-confirm-res").addEventListener("click", () => {
          const status = document.getElementById("res-status").value;
          const notes = document.getElementById("res-notes").value.trim();
          if (notes.length < 4) {
            showToast("Agrega una nota breve explicando el fallo.");
            return;
          }
          let strikeUid = "";
          let strikeName = "";
          if (status === "resolved_for_worker") {
            strikeUid = d.clientId;
            strikeName = d.clientName;
          } else if (status === "resolved_for_client") {
            strikeUid = d.professionalOwnerId;
            strikeName = d.professionalName;
          }
          d.status = status;
          d.resolutionNotes = notes;
          d.strikeAppliedToUid = strikeUid;
          const linkedReq = state.serviceRequests.find((r) => r.id === d.requestId);
          if (linkedReq) linkedReq.hasActiveDispute = false;
          if (strikeUid) {
            applyStrikeToWebUser(strikeUid, strikeName, `${reasonLabel(d.reasonCategory)}: ${notes}`);
          }
          saveState();
          closeModal();
          showToast("Disputa dictaminada.");
          render();
        });
      }
    );
  }

  render();
})();
