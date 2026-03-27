# 生命保険管理システム（React版）

## ■ 概要
本システムは、生命保険会社の業務を想定したWebアプリケーションです。  
顧客・商品・申込・契約の一連の業務フローを実装しています。

---

## ■ 目的
- システム設計の理解
- フロント・バックエンド分離の実践
- 実務レベルのCRUD機能の実装

---

## ■ 技術スタック

| 分類 | 技術 |
|------|------|
| フロントエンド | React + Vite + Bootstrap |
| 状態管理 | React Query |
| API通信 | Axios |
| バックエンド | Spring Boot 3 |
| ORM | MyBatis |
| データベース | MySQL |
| 通信方式 | REST API（JSON） |

---
# 生命保険管理システム（React版）

## ■ 概要
本システムは、生命保険会社の業務を想定したWebアプリケーションです。  
顧客・商品・申込・契約の一連の業務フローを実装しています。

---

## ■ 目的
- システム設計の理解
- フロント・バックエンド分離の実践
- 実務レベルのCRUD機能の実装

---

## ■ 技術スタック

| 分類 | 技術 |
|------|------|
| フロントエンド | React  + Bootstrap |
| 状態管理 | React Query |
| API通信 | Axios |
| バックエンド | Spring Boot 3 |
| ORM | MyBatis |
| データベース | MySQL |
| 通信方式 | REST API（JSON） |

---

## ■ アーキテクチャ
構成としては、Reactからaxiosを使ってAPIを呼び出し、
Controller、Service、Mapperを経由して
データベースと連携する構成です。

フロントとバックエンドを分離することで、
保守性と拡張性を向上させています。
React UI
/（axios）
Controller
/
Service
/
Mapper
/
MySQL


---

## ■ データフロー

画面入力
↓
React（UI）
↓
axios
↓
REST API（Controller）
↓
Service
↓
DB
↓
JSON返却
↓
React描画


---

## ■ 主な機能

### ● 顧客管理
- 顧客登録
- 顧客編集
- 顧客削除
- 顧客検索
- 顧客詳細表示

### ● 商品管理
- 商品登録・編集・削除
- 商品検索・一覧

### ● 申込管理
- 申込登録
- 申込詳細表示
- 商品明細管理

### ● 契約管理
- 契約作成（申込から）
- 契約詳細表示
- 契約検索

---

## ■ フロントエンド設計（React）

### ディレクトリ構成
src/
api/  API通信
hooks/  React Query
pages/  画面
components/ 共通UI
 utils/ 共通処理


---

## ■ 使用Hook

```js
useCustomers       // 顧客一覧
useCustomer        // 顧客詳細
useProducts        // 商品一覧
useProduct         // 商品詳細
useApplications    // 申込一覧
useApplication     // 申込詳細
useDeleteCustomer  // 削除


■ 設計の工夫
● コンポーネント共通化
● ApplicationDetailSectionを作成
● 申込詳細・契約詳細で再利用

設計面では、コンポーネントの共通化を意識しました。

例えば、申込詳細画面と契約詳細画面で、
同じ表示部分をApplicationDetailSectionとして共通化しました。

これにより、コードの重複を減らし、
保守性を向上させています。

👉 UIの統一・保守性向上

● フォーム共通化
● InputRowコンポーネント
● 検索フォームの統一

---
■ フロント最適化
● コンポーネント共通化
● APIエラーステータス対応

■ エラーハンドリング
● ステータス    内容 
● 400         入力エラー
● 404         データなし
● 500         サーバーエラー 



■ 技術的なポイント
● React Queryによるキャッシュ管理
● AxiosでAPI通信統一
● コンポーネント分割による再利用性向上
● 日付フォーマットの統一

■ まとめ
● フロント・バックエンド分離設計を採用
● REST APIによる通信を実現
● Reactで実務レベルのUIを構築
● 共通コンポーネント化により保守性を向上