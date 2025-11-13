"use client";
import { useRouter } from "next/navigation";
import { Button, Card, Flex, Form, FormProps, Input, message, Select, Spin } from "antd";
import { showErrorNotification } from "@/shared/helpers/notification";
import TextArea from "antd/es/input/TextArea";
import React, { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  interface RegisterRequest {
    nama: string;
    username: string;
    email: string;
    jabatan: string;
    company: string;
    no_telp: string;
    alamat: string;
    kota: string;
    provinsi: string;
    negara: string;
    password: string;
    confirm_password: string;
  }
  interface DataMasterCompany {
    id: string;
    nama_company: string;
  }
  interface DataMasterJabatan {
    id: string;
    nama_jabatan: string;
  }
  interface DataMasterKota {
    id: string;
    nama_kota: string;
  }
  interface DataMasterProvinsi {
    id: string;
    nama_provinsi: string;
  }
  interface DataMasterNegara {
    id: string;
    nama_negara: string;
  }
  const [company, setCompany] = React.useState<DataMasterCompany[] | []>([]);
  const [jabatan, setJabatan] = React.useState<DataMasterJabatan[] | []>([]);
  const [kota, setKota] = React.useState<DataMasterKota[] | []>([]);
  const [provinsi, setProvinsi] = React.useState<DataMasterProvinsi[] | []>([]);
  const [negara, setNegara] = React.useState<DataMasterNegara[] | []>([]);

  const getDataMaster = async () => {
    try {
      setIsLoading(true);
      const url = "http://localhost:5000";
      // const url = `${process.env.NEXT_PUBLIC_BASEPATH || 'http://localhost:3000'}`;

      // const res = await fetch("/api/get-data-all", {
      //   method: "get",
      // });

      const urlCompany = url + "/companies/getAll";
      const resCompany = await fetch(urlCompany, {
        headers: {
          "content-type": "application/json",
        },
      });
      const dataCompany = await resCompany.json();
      setCompany(dataCompany);

      const urlJabatan = url + "/jabatan/getAll";
      const resJabatan = await fetch(urlJabatan, {
        headers: {
          "content-type": "application/json",
        },
      });
      const dataJabatan = await resJabatan.json();
      setJabatan(dataJabatan);

      const urlKota = url + "/kota/getAll";
      const resKota = await fetch(urlKota, {
        headers: {
          "content-type": "application/json",
        },
      });
      const dataKota = await resKota.json();
      setKota(dataKota);

      const urlProvinsi = url + "/provinsi/getAll";
      const resProvinsi = await fetch(urlProvinsi, {
        headers: {
          "content-type": "application/json",
        },
      });
      const dataProvinsi = await resProvinsi.json();
      setProvinsi(dataProvinsi);

      const urlNegara = url + "/negara/getAll";
      const resNegara = await fetch(urlNegara, {
        headers: {
          "content-type": "application/json",
        },
      });
      const dataNegara = await resNegara.json();
      setNegara(dataNegara);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      message.error("failed to get data");
      setInterval(() => {
        window.location.reload();
      }, 5000);
    }
  };

  const handleRegister: FormProps<RegisterRequest>["onFinish"] = async (val) => {
    try {
      setIsLoading(true);
      if (val.password != val.confirm_password) {
        throw new Error("Password dan Confirm Password Tidak Sama");
      }
      const res = await fetch("http://localhost:5000/auth/register", {
        method: "post",
        body: JSON.stringify(val),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.message);
      router.push("/auth/login");
      setIsLoading(false);
    } catch (error: unknown) {
      setIsLoading(false);
      if (error instanceof Error) {
        showErrorNotification(error.message);
      } else {
        showErrorNotification("Terjadi kesalahan yang tidak diketahui.");
      }
    }
  };

  React.useEffect(() => {
    getDataMaster();
  }, []);

  return (
    <div className="relative min-h-screen w-full">
      <Flex align="center" justify="center" className="min-h-[100vh]">
        <Card className="!shadow-xl !rounded-3xl !bg-[#DCDCDC] !w-1/2" style={{ width: '50%' }}>
          <Spin spinning={isLoading} tip="Register in..." size="large"></Spin>
          <b className="text-[20px] flex text-align-center justify-center mb-2">REGISTRASI</b>
          <Form layout="vertical" onFinish={handleRegister} autoComplete="off">
            <Form.Item<RegisterRequest>
              name="nama"
              label="Nama"
              rules={[
                { required: true, message: "Please input your nama!" },
                {
                  max: 100,
                  message: "Nama must be at most 100 characters.",
                },
              ]}
            >
              <Input placeholder="Masukan nama anda" />
            </Form.Item>
            <Form.Item<RegisterRequest>
              name="username"
              label="Username"
              rules={[
                { required: true, message: "Please input your username!" },
                {
                  min: 6,
                  message: "Username must be at least 6 characters.",
                },
                {
                  pattern: /^(?![._])[a-z0-9._]{6,16}(?<![._])$/,
                  message: "Username is not Valid",
                },
              ]}
            >
              <Input placeholder="Masukan username anda" />
            </Form.Item>
            <Form.Item<RegisterRequest>
              name="email"
              label="Email"
              rules={[
                { required: true, message: "Please input your email!" },
                {
                  pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Company Email must be a valid email.",
                },
              ]}
            >
              <Input placeholder="Masukan email anda" />
            </Form.Item>
            <div className="w-full flex flex-row gap-4">
              <div className="w-1/2">
                <Form.Item<RegisterRequest> name="jabatan" label="Jabatan" rules={[{ required: true, message: "Please input your jabatan!" }]}>
                  <Select showSearch optionFilterProp="children" size={"large"}>
                    {jabatan?.map((item) => (
                      <Select.Option key={item.id} value={item.id}>
                        {item.nama_jabatan}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
              <div className="w-1/2">
                <Form.Item<RegisterRequest> name="company" label="Company" rules={[{ required: true, message: "Please input your company!" }]}>
                  <Select showSearch optionFilterProp="children" size={"large"}>
                    {company?.map((item) => (
                      <Select.Option key={item.id} value={item.id}>
                        {item.nama_company}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
            </div>
            <Form.Item<RegisterRequest>
              name="no_telp"
              label="No Telp"
              rules={[
                { required: true, message: "Please input your No Telp!" },
                {
                  pattern: /^(\+62|62)?[\s-]?0?8[1-9]{1}\d{1}[\s-]?\d{4}[\s-]?\d{2,5}$/,
                  message: "Phone must be a valid phone number.",
                },
                {
                  max: 15,
                  message: "Phone must be at most 15 characters.",
                },
              ]}
            >
              <Input placeholder="Masukan No Telp anda" />
            </Form.Item>
            <Form.Item<RegisterRequest> name="alamat" label="Alamat" rules={[{ required: true, message: "Please input your Alamat!" }]}>
              <TextArea placeholder="Masukan No Telp anda" />
            </Form.Item>
            <Form.Item<RegisterRequest> name="kota" label="Kota" rules={[{ required: false, message: "Please input your Kota!" }]}>
              <Select showSearch optionFilterProp="children" size={"large"}>
                {kota?.map((item) => (
                  <Select.Option key={item.id} value={item.id}>
                    {item.nama_kota}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item<RegisterRequest> name="provinsi" label="Provinsi" rules={[{ required: false, message: "Please input your Provinsi!" }]}>
              <Select showSearch optionFilterProp="children" size={"large"}>
                {provinsi?.map((item) => (
                  <Select.Option key={item.id} value={item.id}>
                    {item.nama_provinsi}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item<RegisterRequest> name="negara" label="Negara" rules={[{ required: false, message: "Please input your Negara!" }]}>
              <Select showSearch optionFilterProp="children" size={"large"}>
                {negara?.map((item) => (
                  <Select.Option key={item.id} value={item.id}>
                    {item.nama_negara}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item<RegisterRequest> name="password" label="Password" rules={[{ required: true, message: "Please input your password!" }]}>
              <Input.Password placeholder="Masukan password anda" />
            </Form.Item>
            <Form.Item<RegisterRequest> name="confirm_password" label="Confirm Password" rules={[{ required: true, message: "Please input your confirm password!" }]}>
              <Input.Password placeholder="Masukan konfirmasi password anda" />
            </Form.Item>
            <Flex justify="center" align="center" gap={12}>
              <Button htmlType="submit" className="!bg-[#044693] hover:!bg-[#044693]/80 !text-white hover:!text-black !border-none">
                Daftar
              </Button>
            </Flex>
          </Form>
          <Flex justify="center" align="center" className="!mt-2">
            <p>
              Sudah punya akun? <a href="/">Login</a>
            </p>
          </Flex>
        </Card>
      </Flex>
    </div>
  );
}
