# Nim 實驗室

[官方網站](https://thenimlab.github.io/)　·　[影片庫](https://thenimlab.github.io/#videos)　·　[隨片實驗](https://thenimlab.github.io/#labs)　·　[提示詞庫](https://thenimlab.github.io/#prompts)　·　[資源下載](https://thenimlab.github.io/#resources)

用廣東話示範 AI 工具，從修圖、製作影片到處理日常工作。想找某一集，可以在影片庫按主題選擇，或搜尋工具名稱。每集都有簡介和正片連結，標有「附實驗」的集數另有練習材料。

[YouTube](https://www.youtube.com/@thenimlab-h5k)　·　[Facebook](https://www.facebook.com/profile.php?id=61594374443952)　·　[Instagram](https://www.instagram.com/thenimlab/)　·　[Threads](https://www.threads.com/@thenimlab)

## GPT-6.3 Astra

[本集專頁](https://thenimlab.github.io/#astra-guide)　·　[觀看正片](https://www.youtube.com/watch?v=oUSKWAYbEf4)　·　[下載本集練習包](https://thenimlab.github.io/resources/astra/astra-practice.zip)

不需要帳戶或 API 金鑰。可以直接進入瀏覽器操作，或下載 CSV，用自己熟悉的試算表重做一次。

| 實驗 | 動手試 | 原始資料 | 回看正片 |
| --- | --- | --- | --- |
| 球落地的聲音，慢了多少？ | [聽兩遍並核對秒數](https://thenimlab.github.io/#astra) | [四段事件](resources/astra/events.csv) · [時間差表](resources/astra/sync.csv) | [03:50](https://youtu.be/oUSKWAYbEf4?t=230) |
| 滿 100 元，還要付運費？ | [輸入金額測試](https://thenimlab.github.io/#shipping) | [訂單對照表](resources/astra/shipping.csv) | [06:09](https://youtu.be/oUSKWAYbEf4?t=369) |

[練習說明](resources/astra/README.md)　·　[三段提示詞](resources/astra/prompts.md)　·　[參考解答](resources/astra/answers.md)　·　[版本紀錄](CHANGELOG.md)

落球練習使用合成聲效與模擬數據，訂單練習只計算規則，不會向商店送出訂單。兩者均用來示範怎樣驗證答案。

## 影片庫如何更新

1. 正片公開後，在 [episodes.js](episodes.js) 加入一筆資料。依發佈日期由新至舊排列，填寫 YouTube 影片 ID、標題、日期、主題、簡介和縮圖路徑。縮圖放在 `assets/episodes/`，檔名使用影片 ID。
2. 首頁自動選取清單首三集，主題和片數由同一清單產生。一般集數的連結是 `#video/` 加影片 ID。日後加設專屬實驗頁時，保留原有連結。
3. 只有配有練習的集數才加入教材。核對提示詞、檔案版本、連結和字體顯示後，再更新公開網站。

## 來源與使用

網站及教材由 Nim 實驗室製作，練習檔供讀者自行跟做。網站首頁插畫以 Nim 原有角色為基礎，由 AI 輔助繪製。網站採用 [源泉圓體網頁子集](assets/fonts/README.md)，隨附 [SIL Open Font License](assets/fonts/OFL.txt)。其餘作品由原權利人保留權利。
