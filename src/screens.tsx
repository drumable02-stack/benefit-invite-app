import React, { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { categories, services } from "./catalog";
import { db } from "./data";
import { blue, Button, useApp } from "./state";
const S = StyleSheet.create({
  page: {
    width: "100%",
    maxWidth: 650,
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingVertical: 20,
    gap: 16,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 7 },
  card: { backgroundColor: "white", borderRadius: 22, padding: 16, gap: 14 },
  title: {
    color: "#172338",
    fontWeight: "800",
    fontSize: 21,
    letterSpacing: -0.7,
  },
  muted: { color: "#64738A", fontSize: 13, lineHeight: 20 },
  field: { flex: 1, fontSize: 16, color: "#162137", padding: 12 },
  logo: {
    width: 54,
    height: 54,
    borderRadius: 15,
    resizeMode: "contain",
    borderWidth: 1,
    borderColor: "#EEF0F3",
  },
  tile: {
    width: "20%",
    alignItems: "center",
    gap: 4,
    paddingVertical: 7,
    borderRadius: 16,
  },
  badge: {
    fontSize: 11,
    color: blue,
    backgroundColor: "#EAF2FF",
    fontWeight: "600",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
});
function Page({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      style={{ backgroundColor: "#F3F6FB" }}
      contentContainerStyle={S.page}
    >
      <View style={[S.row, { paddingHorizontal: 5 }]}>
        <Ionicons name="mail" color={blue} size={26} />
        <Text style={[S.title, { flex: 1, fontSize: 23 }]}>{title}</Text>
        {!db && <Text style={S.badge}>로컬 테스트</Text>}
      </View>
      {children}
    </ScrollView>
  );
}
function Step({
  n,
  min = 1,
  change,
}: {
  n: number;
  min?: number;
  change: (n: number) => void;
}) {
  return (
    <View style={S.row}>
      <Button
        small
        label="−"
        disabled={n <= min}
        onPress={() => change(n - 1)}
      />
      <Text style={{ fontWeight: "700" }}>{n}명</Text>
      <Button
        small
        label="＋"
        disabled={n >= 50}
        onPress={() => change(n + 1)}
      />
    </View>
  );
}
export function Browse({ register = false }) {
  const { board, run, show } = useApp();
  const [group, filter] = useState(0),
    [q, search] = useState(""),
    [selected, select] = useState("ktmmobile"),
    [code, edit] = useState(""),
    [n, change] = useState(1);
  const list = services.filter(
    (i) =>
      (!group || group === i.group) &&
      (i.name + i.id).toLowerCase().includes(q.trim().toLowerCase()),
  );
  const item = list.find((i) => i.id === selected) ?? list[0];
  const raw = code.trim();
  const valid =
    item &&
    (/^https?:\/\/[^\s/]+/i.test(raw)
      ? item.kind.includes("링크")
      : item.kind !== "링크" && /^[^\s/:]+$/.test(raw));
  const count = (id: string) => board.counts[id] || 0;
  const reset = () => {
    edit("");
    change(1);
  };
  return (
    <Page title={register ? "초대장 등록" : "돈버는 초대모아"}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 6 }}
      >
        {categories.map((c, i) => (
          <Pressable
            key={c}
            onPress={() => {
              filter(i);
              reset();
            }}
            style={{
              paddingVertical: 10,
              paddingHorizontal: 12,
              backgroundColor: i === group ? blue : "white",
              borderRadius: 20,
            }}
          >
            <Text
              style={{
                color: i === group ? "white" : "#485673",
                fontSize: 13,
                fontWeight: "600",
              }}
            >
              {c}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
      <View
        style={[
          S.row,
          { backgroundColor: "white", borderRadius: 15, paddingHorizontal: 14 },
        ]}
      >
        <Ionicons name="search" size={21} color="#8290A5" />
        <TextInput
          style={S.field}
          value={q}
          onChangeText={(t) => {
            search(t);
            reset();
          }}
          placeholder="서비스 이름 검색"
          placeholderTextColor="#8491A5"
        />
      </View>
      <View
        style={{
          backgroundColor: "white",
          borderRadius: 22,
          paddingHorizontal: 3,
          paddingVertical: 10,
          flexDirection: "row",
          flexWrap: "wrap",
        }}
      >
        {list.map((i) => (
          <Pressable
            key={i.id}
            onPress={() => {
              select(i.id);
              reset();
            }}
            style={[S.tile, item === i && { backgroundColor: "#EDF5FF" }]}
          >
            <Image source={i.logo} style={S.logo} />
            <Text
              numberOfLines={2}
              style={{
                fontSize: 12,
                lineHeight: 16,
                height: 32,
                textAlign: "center",
                fontWeight: "600",
                color: item === i ? blue : "#243044",
              }}
            >
              {i.name}
            </Text>
            <Text style={S.badge}>{count(i.id)}건</Text>
          </Pressable>
        ))}
        <Pressable style={S.tile} onPress={() => show("서비스 제안")}>
          <View
            style={[
              S.logo,
              {
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#F5F8FC",
              },
            ]}
          >
            <Ionicons name="add" size={30} color={blue} />
          </View>
          <Text style={S.muted}>서비스 제안</Text>
        </Pressable>
      </View>
      {item ? (
        <View style={S.card}>
          <View style={S.row}>
            <Text style={[S.title, { flex: 1 }]}>{item.name}</Text>
            <Text style={S.badge}>초대 {item.kind}</Text>
          </View>
          {register ? (
            <>
              <TextInput
                style={[
                  S.field,
                  {
                    flex: 0,
                    backgroundColor: "#F3F6FB",
                    borderRadius: 12,
                    minHeight: 52,
                  },
                ]}
                maxLength={2048}
                autoCapitalize="none"
                autoCorrect={false}
                value={code}
                onChangeText={edit}
                placeholder={item.kind.replace("·", " 또는 ") + " 입력"}
              />
              <View style={S.row}>
                <Text style={{ flex: 1 }}>모집 인원</Text>
                <Step n={n} change={change} />
              </View>
              <Button
                label="초대장 등록 (광고 시청 후)"
                disabled={!valid}
                onPress={() =>
                  run("create_invite", { s: item.id, v: raw, n }, reset)
                }
              />
            </>
          ) : (
            <>
              <View style={S.row}>
                {[item.mine, item.friend].map((r, j) => (
                  <View
                    key={j}
                    style={{
                      flex: 1,
                      alignSelf: "stretch",
                      padding: 13,
                      borderRadius: 15,
                      backgroundColor: "#F1F6FF",
                      gap: 6,
                    }}
                  >
                    <Text style={S.muted}>{j ? "친구 보상" : "내 보상"}</Text>
                    <Text
                      style={{ color: blue, fontWeight: "700", fontSize: 16 }}
                    >
                      {r}
                    </Text>
                  </View>
                ))}
              </View>
              <Text style={{ lineHeight: 22 }}>{item.guide}</Text>
              <Text style={S.muted}>
                혜택과 조건은 시기에 따라 달라요. 공식 앱에서 확인해 주세요.
              </Text>
              <Text style={[S.title, { fontSize: 16 }]}>공식 앱 미리보기</Text>
              <ScrollView
                horizontal
                snapToInterval={202}
                decelerationRate="fast"
                contentContainerStyle={{ gap: 10 }}
              >
                {item.shots.map((shot, j) => (
                  <Image
                    key={j}
                    source={shot}
                    style={{
                      width: 192,
                      height: 264,
                      borderRadius: 16,
                      resizeMode: "contain",
                    }}
                  />
                ))}
              </ScrollView>
              <Button
                label={
                  count(item.id)
                    ? "초대장 받기 (광고 시청 후)"
                    : "남은 초대장이 없어요"
                }
                disabled={!count(item.id)}
                onPress={() => run("claim_invite", { s: item.id })}
              />
            </>
          )}
        </View>
      ) : (
        <Text style={S.muted}>검색 결과가 없어요</Text>
      )}
      {!register && (
        <Text
          style={{
            fontSize: 11,
            color: "#8B95A1",
            textAlign: "center",
            marginVertical: 20,
            lineHeight: 17,
          }}
        >
          본 앱은 각 서비스·기업과 제휴·관련 없는 비공식 사용자 커뮤니티이며, 표시된 서비스명·로고·이미지의 권리는 각 권리자에게 있습니다.
        </Text>
      )}
    </Page>
  );
}
const nameOf = (id: string) => services.find((i) => i.id === id)?.name;
export function Mine() {
  const {
    board: { mine, received },
    show,
    run,
  } = useApp();
  const [confirm, ask] = useState("");
  return (
    <Page title="내 초대장">
      <View style={[S.card, { backgroundColor: blue }]}>
        <Text
          style={{ color: "white", textAlign: "center", fontWeight: "700" }}
        >
          등록한 수　{mine.length}　 ·　 받은 수　{received.length}
        </Text>
      </View>
      <Text style={S.title}>등록한 초대장</Text>
      {!mine.length && (
        <Text style={S.muted}>아직 등록한 초대장이 없어요.</Text>
      )}
      {mine.map((i) => (
        <View key={i.id} style={S.card}>
          <View style={S.row}>
            <Text style={{ flex: 1, fontWeight: "700" }}>
              {nameOf(i.service)}
            </Text>
            <Text style={S.badge}>
              {i.reports >= 3
                ? "신고 정지"
                : i.paused
                  ? "일시정지"
                  : i.assigned === i.capacity
                    ? "마감"
                    : "모집 중"}
            </Text>
          </View>
          <Text numberOfLines={1} style={S.muted}>
            {i.code}
          </Text>
          <View style={S.row}>
            <Text style={{ flex: 1 }}>배정 {i.assigned}명</Text>
            <Step
              min={Math.max(1, i.assigned)}
              n={i.capacity}
              change={(n) => run("set_invite_count", { k: i.id, n })}
            />
          </View>
          <View style={S.row}>
            <Button
              small
              disabled={i.reports >= 3}
              label={i.paused ? "재개" : "일시정지"}
              onPress={() => run("toggle_invite_pause", { k: i.id })}
            />
            <Button
              small
              label={confirm === i.id ? "삭제 확정" : "삭제"}
              onPress={() =>
                confirm === i.id ? run("delete_invite", { k: i.id }) : ask(i.id)
              }
            />
            {confirm === i.id && (
              <Button small label="취소" onPress={() => ask("")} />
            )}
          </View>
        </View>
      ))}
      <Text style={S.title}>받은 초대장</Text>
      {!received.length && (
        <Text style={S.muted}>받은 초대장이 여기에 표시돼요.</Text>
      )}
      {received.map((i) => (
        <View key={i.id} style={[S.card, S.row]}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "700" }}>{nameOf(i.service)}</Text>
            <Text numberOfLines={1} style={S.muted}>
              {i.code}
            </Text>
          </View>
          <Button
            small
            label="복사"
            onPress={() => show("받은 초대장", i.code)}
          />
          <Button
            small
            disabled={i.reported}
            label={i.reported ? "신고됨" : "신고"}
            onPress={() => run("report_invite", { k: i.id })}
          />
        </View>
      ))}
    </Page>
  );
}
