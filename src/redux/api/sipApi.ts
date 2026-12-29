/* eslint-disable @typescript-eslint/no-explicit-any */
import { baseApi } from "./baseApi";

export const sipApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSipConfig: builder.query<any, string | void>({
      query: (workspaceId) => ({
        url: "/sip/config",
        params: workspaceId ? { workspace_id: workspaceId } : undefined,
      }),
    }),
    updateSipConfig: builder.mutation<any, any>({
      query: (body) => ({
        url: "/sip/config",
        method: "PUT",
        body,
      }),
    }),
    syncSipTrunk: builder.mutation<any, { workspace_id?: string | null } | void>({
      query: (body) => ({
        url: "/sip/sync",
        method: "POST",
        body: body || {},
      }),
    }),
    outboundSipCall: builder.mutation<any, { to_number: string; contact_name?: string; workspace_id?: string | null }>({
      query: (body) => ({
        url: "/sip/outbound",
        method: "POST",
        body,
      }),
    }),
    getSipStatus: builder.query<any, void>({
      query: () => "/sip/status",
    }),
    getActiveSipExtension: builder.query<any, string | void>({
      query: (workspaceId) => ({
        url: "/sip/active-extension",
        params: workspaceId ? { workspace_id: workspaceId } : undefined,
      }),
    }),
    startWebSipCall: builder.mutation<any, { to_number: string; contact_name?: string; contact_id?: string | null; workspace_id?: string | null }>({
      query: (body) => ({
        url: "/sip/web-call",
        method: "POST",
        body,
      }),
    }),
    hangupSipCall: builder.mutation<any, { room_name: string; duration_sec?: number }>({
      query: (body) => ({
        url: "/sip/hangup",
        method: "POST",
        body,
      }),
    }),
    uploadSipRecording: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "/sip/recording",
        method: "POST",
        body: formData,
      }),
    }),
  }),
});

export const {
  useGetSipConfigQuery,
  useUpdateSipConfigMutation,
  useSyncSipTrunkMutation,
  useOutboundSipCallMutation,
  useGetSipStatusQuery,
  useGetActiveSipExtensionQuery,
  useStartWebSipCallMutation,
  useHangupSipCallMutation,
  useUploadSipRecordingMutation,
} = sipApi;
