# ER図（エンティティ・リレーション図）

---

## エンティティ一覧

### Customer（顧客）
- customer_id（PK）　顧客ID
- customer_name　顧客氏名
- customer_name_kana　顧客氏名カナ
- age　年齢
- phone_number　電話番号
- email　メールアドレス
- sex　性別
- address　住所
- birthday　生年月日
- staff_id（FK, 担当者）　担当職員ID
- created_at　作成日時
- updated_at　更新日時
- created_by　作成者
- updated_by　更新者

### Product（商品）
- product_id（PK）　商品ID
- product_name　商品名
- product_type　商品種別
- insurance_term　保険期間
- premium_amount　保険料
- insurance_amount　保険金額
- description　商品説明
- sale_status　販売状況
- created_by　作成者
- updated_by　更新者
- created_at　作成日時
- updated_at　更新日時

### Staff（職員）
- staff_id（PK）　職員ID
- login_id　ログインID
- password　パスワード
- staff_name　職員氏名
- staff_name_kana　職員氏名カナ
- email　メールアドレス
- phone_number　電話番号
- branch_name　支店名
- created_at　作成日時
- updated_at　更新日時
- created_by　作成者
- updated_by　更新者

### Application（申込）
- application_id（PK）　申込ID
- customer_id（FK, 申込者）　顧客ID
- applied_date　申込日
- payment_method　支払方法
- application_status　申込ステータス
- created_at　作成日時
- updated_at　更新日時
- created_by　作成者
- updated_by　更新者

### ApplicationDetail（申込詳細）
- application_id（FK, 申込）　申込ID
- product_id（FK, 商品）　商品ID
- detail_id（PK）　明細ID（1からの連番）
- created_at　作成日時（実装では使用されていない可能性あり）
- updated_at　更新日時（実装では使用されていない可能性あり）
- created_by　作成者（実装では使用されていない可能性あり）
- updated_by　更新者（実装では使用されていない可能性あり）

**注意**: 保障額、保険料、期間は商品（Product）テーブルから取得するため、このテーブルには保持しない。

### Contract（契約）
- contract_id（PK）　契約ID
- application_id（FK, 申込）　申込ID
- contract_start_date　契約開始日
- contract_end_date　契約終了日
- contract_status　契約ステータス（契約中／解約／満了）
- total_premium　合計保険料
- created_at　作成日時
- updated_at　更新日時
- created_by　作成者（職員名）
- updated_by　更新者（実装では使用されていない可能性あり）

---

## リレーション（1対多で表記）
- Staff 1 : * Customer（1人の職員が複数の顧客を担当）
- Customer 1 : * Application（1人の顧客が複数の申込を持つ）
- Application 1 : * ApplicationDetail（1つの申込が複数の申込詳細を持つ）
- Product 1 : * ApplicationDetail（1つの商品が複数の申込詳細に紐づく）
- Application 1 : * Contract（1つの申込が複数の契約に紐づく）

---

## PlantUML記法（ER図生成用）

```plantuml
@startuml
entity "Customer（顧客）" as customer {
  * customer_id : int <<PK>> // 顧客ID
  --
  customer_name : varchar // 顧客氏名
  customer_name_kana : varchar // 顧客氏名カナ
  age : int // 年齢
  phone_number : varchar // 電話番号
  email : varchar // メールアドレス
  sex : varchar // 性別
  address : varchar // 住所
  birthday : date // 生年月日
  staff_id : int <<FK>> // 担当職員ID
  created_at : datetime // 作成日時
  updated_at : datetime // 更新日時
  created_by : varchar // 作成者
  updated_by : varchar // 更新者
}

entity "Product（商品）" as product {
  * product_id : int <<PK>> // 商品ID
  --
  product_name : varchar // 商品名
  product_type : varchar // 商品種別
  insurance_term : int // 保険期間
  premium_amount : int // 保険料
  insurance_amount : int // 保険金額
  description : varchar // 商品説明
  sale_status : varchar // 販売状況
  created_by : varchar // 作成者
  updated_by : varchar // 更新者
  created_at : datetime // 作成日時
  updated_at : datetime // 更新日時
}

entity "Staff（職員）" as staff {
  * staff_id : int <<PK>> // 職員ID
  --
  login_id : varchar // ログインID
  password : varchar // パスワード
  staff_name : varchar // 職員氏名
  staff_name_kana : varchar // 職員氏名カナ
  email : varchar // メールアドレス
  phone_number : varchar // 電話番号
  branch_name : varchar // 支店名
  created_at : datetime // 作成日時
  updated_at : datetime // 更新日時
  created_by : varchar // 作成者
  updated_by : varchar // 更新者
}

entity "Application（申込）" as application {
  * application_id : int <<PK>> // 申込ID
  --
  customer_id : int <<FK>> // 顧客ID
  applied_date : date // 申込日
  payment_method : varchar // 支払方法
  application_status : varchar // 申込ステータス
  created_at : datetime // 作成日時
  updated_at : datetime // 更新日時
  created_by : varchar // 作成者
  updated_by : varchar // 更新者
}

entity "ApplicationDetail（申込詳細）" as application_detail {
  * detail_id : int <<PK>> // 明細ID（1からの連番）
  --
  application_id : int <<FK>> // 申込ID
  product_id : int <<FK>> // 商品ID
  // 保障額、保険料、期間は商品（Product）テーブルから取得
}

entity "Contract（契約）" as contract {
  * contract_id : int <<PK>> // 契約ID
  --
  application_id : int <<FK>> // 申込ID
  contract_start_date : date // 契約開始日
  contract_end_date : date // 契約終了日
  contract_status : varchar // 契約ステータス（契約中／解約／満了）
  total_premium : int // 合計保険料
  created_at : datetime // 作成日時
  updated_at : datetime // 更新日時
  created_by : varchar // 作成者（職員名）
  updated_by : varchar // 更新者
}

staff ||--o{ customer : "担当"
customer ||--o{ application : "申込"
application ||--o{ application_detail : "申込詳細"
product ||--o{ application_detail : "申込詳細"
application ||--o{ contract : "契約"
@enduml
```