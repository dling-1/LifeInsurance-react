package com.example.app.common;

/**
 * 共通定数クラス
 */
public final class AppConstants {

    // インスタンス化防止
    private AppConstants() {
    }

    /* ===== URL ===== */
    public static final String LAYOUT_BASE = "layout/base";
    public static final int FLAG_OFF = 0;

    /* ===== ステータス ===== */
    public static final String STATUS_ACTIVE = "ACTIVE";
    public static final String STATUS_INACTIVE = "INACTIVE";

    /* ===== セッションキー ===== */
    public static final String SESSION_LOGIN_STAFF = "loginId";

    /* ===== 日付フォーマット ===== */
    public static final String DATE_FORMAT = "yyyy/MM/dd";
    public static final String DATETIME_FORMAT = "yyyy/MM/dd HH:mm:ss";

    /* ===== メッセージ ===== */
    public static final String MSG_SUCCESS = "正常に処理が完了しました。";
    public static final String MSG_ERROR = "エラーが発生しました。";
}
