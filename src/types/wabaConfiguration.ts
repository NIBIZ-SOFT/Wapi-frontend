export interface ReplyRef {
  id: string;
  type: string;
  resource?: {
    _id: string;
    name?: string;
    template_name?: string;
    [key: string]: unknown;
  };
}

export interface DelayedReplyRef extends ReplyRef {
  delay_minutes: number;
}

export interface DelayedAiTakeoverConfig {
  enabled: boolean;
  delay_minutes: number;
  chatbot_id?: string | null;
  fallback_message: string;
  trigger_mode: "always" | "business_hours" | "after_hours";
  skip_if_assigned: boolean;
}

export interface WabaConfigPayload {
  out_of_working_hours?: ReplyRef | null;
  welcome_message?: ReplyRef | null;
  delayed_reply?: DelayedReplyRef | null;
  fallback_message?: ReplyRef | null;
  reengagement_message?: ReplyRef | null;
  round_robin_assignment?: boolean;
  delayed_ai_takeover?: DelayedAiTakeoverConfig | null;
}

export interface WabaConfigData extends WabaConfigPayload {
  _id?: string;
  waba_id?: string;
}

export interface WabaConfigResponse {
  success: boolean;
  message?: string;
  data: WabaConfigData;
}

export interface ManualConnectionKeysProps {
  isDisabled?: boolean;
}

export interface QRCodeConnectionProps {
  isDisabled?: boolean;
}
