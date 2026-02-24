```plantuml

@startuml
entity "Customer（顧客）" as customer {
  * customer_id : <<PK>> 顧客ID
  --
  customer_name :  顧客氏名
  customer_name_kana :  顧客氏名カナ
  age :  年齢
  phone_number :  電話番号
  email : メールアドレス
  sex :  性別
  address : 住所
  birthday :  生年月日
  staff_id :  <<FK>>  担当職員ID
  created_at :  作成日時
  updated_at :  更新日時
  created_by :  作成者
  updated_by :  更新者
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
  * staff_id : 　　職員ID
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
  application_date : date // 申込日
  status : varchar // 申込状況
  created_at : datetime // 作成日時
  updated_at : datetime // 更新日時
  created_by : varchar // 作成者
  updated_by : varchar // 更新者
}

entity "ApplicationDetail（申込詳細）" as application_detail {
  * application_detail_id : int <<PK>> // 申込詳細ID
  --
  application_id : int <<FK>> // 申込ID
  product_id : int <<FK>> // 商品ID
  coverage_amount : int // 保障額
  premium : int // 保険料
  term : int // 期間
  created_at : datetime // 作成日時
  updated_at : datetime // 更新日時
  created_by : varchar // 作成者
  updated_by : varchar // 更新者
}

entity "Contract（契約）" as contract {
  * contract_id : int <<PK>> // 契約ID
  --
  application_id : int <<FK>> // 申込ID
  contract_date : date // 契約日
  start_date : date // 開始日
  end_date : date // 終了日
  status : varchar // 契約状況
  created_at : datetime // 作成日時
  updated_at : datetime // 更新日時
  created_by : varchar // 作成者
  updated_by : varchar // 更新者
}

staff --o{ customer : "担当"
customer ||--o{ application : "申込"
application ||--o{ application_detail : "申込詳細"
product ||--o{ application_detail : "申込詳細"
application ||--o{ contract : "契約"
@enduml
```