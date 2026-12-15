import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  Text,
  View,
  TextInput,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { Board, db, act, connect, read, empty } from "./data";
import { reward } from "./ads";
export const blue = "#2269F5";
export function Button({
  label,
  onPress,
  disabled = false,
  small = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  small?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        borderRadius: small ? 10 : 15,
        backgroundColor: small ? "#EDF4FF" : blue,
        opacity: disabled ? 0.45 : pressed ? 0.7 : 1,
        padding: small ? 10 : 17,
        alignItems: "center",
      })}
    >
      <Text
        style={{
          fontSize: small ? 13 : 16,
          color: small ? blue : "white",
          fontWeight: "700",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
type Run = (
  name: string,
  args: Parameters<typeof act>[1],
  success?: () => void,
) => void;
const Context = createContext<{
  board: Board;
  run: Run;
  show: (msg: string, value?: string) => void;
}>({ board: empty, run: () => {}, show: () => {} });
export const useApp = () => useContext(Context);
export function Provider({ children }: { children: React.ReactNode }) {
  const [board, set] = useState(empty),
    [msg, message] = useState(""),
    [code, value] = useState(""),
    [mock, simulate] = useState(false),
    [title, input] = useState(""),
    [ready, start] = useState(!db);
  const lock = useRef(false),
    generation = useRef(0);
  function show(m: string, c = "") {
    message(m);
    value(c);
  }
  async function refresh() {
    const id = ++generation.current;
    const data = await read();
    if (id === generation.current) set(data);
  }
  useEffect(() => {
    let active = true;
    const channel = db
      ?.channel("changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "invite_updates" },
        () => refresh().catch(() => show("목록 갱신 실패")),
      );
    connect()
      .then(async () => {
        if (!active) return;
        channel?.subscribe((status) => {
          if (status === "SUBSCRIBED")
            refresh().catch(() => show("목록 갱신 실패"));
        });
        await refresh();
        start(true);
      })
      .catch((e) => show(e.message));
    return () => {
      active = false;
      if (channel) db?.removeChannel(channel);
    };
  }, []);
  async function run(
    name: string,
    args: Parameters<typeof act>[1],
    success?: () => void,
  ) {
    if (lock.current) return;
    if (!ready) return show("연결 상태를 확인하고 앱을 다시 열어 주세요");
    lock.current = true;
    try {
      if (["create_invite", "claim_invite"].includes(name)) {
        if (reward) {
          if (!(await reward())) return show("끝까지 시청해야 완료돼요");
        } else {
          simulate(true);
          await new Promise((r) => setTimeout(r, 2000));
          simulate(false);
        }
      }
      const result = await act(name, args);
      success?.();
      if (result) show("초대장이 도착했어요", result);
      if (name === "create_invite") show("초대장을 등록했어요");
      if (name === "submit_service_request") {
        input("");
        show("제안을 접수했어요");
      }
      if (name === "report_invite") show("신고를 접수했어요");
      await refresh();
    } catch (e: any) {
      show(e.message);
    } finally {
      lock.current = false;
    }
  }
  return (
    <Context.Provider value={{ board, run, show }}>
      {children}
      <Modal
        transparent
        visible={!!msg || mock}
        onRequestClose={() => {
          if (!mock) show("");
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "#10214480",
            justifyContent: "center",
            alignItems: "center",
            padding: 22,
          }}
        >
          <View
            style={{
              width: "100%",
              maxWidth: 380,
              borderRadius: 24,
              backgroundColor: "white",
              padding: 24,
              gap: 16,
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: "700" }}>
              {mock ? "테스트 광고 시청 중 · 2초" : msg}
            </Text>
            {mock ? (
              <ActivityIndicator />
            ) : (
              <>
                {msg === "서비스 제안" ? (
                  <>
                    <TextInput
                      placeholder="서비스 이름"
                      maxLength={100}
                      value={title}
                      onChangeText={input}
                      style={{ padding: 14, backgroundColor: "#f4f6fa" }}
                    />
                    <Button
                      label="제안 보내기"
                      disabled={!title.trim()}
                      onPress={() =>
                        run("submit_service_request", { v: title.trim() })
                      }
                    />
                  </>
                ) : null}
                {code ? (
                  <>
                    <Text selectable numberOfLines={5}>
                      {code}
                    </Text>
                    <Button
                      label="복사하기"
                      onPress={async () => {
                        try {
                          show(
                            (await Clipboard.setStringAsync(code))
                              ? "복사했어요"
                              : "복사할 수 없어요",
                          );
                        } catch {
                          show("복사할 수 없어요");
                        }
                      }}
                    />
                  </>
                ) : null}
                <Button small label="닫기" onPress={() => show("")} />
              </>
            )}
          </View>
        </View>
      </Modal>
    </Context.Provider>
  );
}
